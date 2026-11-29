"""Offline pipeline checks: editing boundary, provenance, and failed-build isolation."""
import contextlib
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from cloud import build, scene

FUNCTION = "void restState(unsigned long now) { display.fillScreen(0); display.drawPixel(2, 3, display.color565(255, 0, 0)); }"


class SceneTests(unittest.TestCase):
    def test_rendering_techniques_are_not_limited_to_original_shape_list(self):
        code = '''void restState(unsigned long now) {
            static uint16_t image[4] = {0, 31, 63488, 65535};
            display.fillScreen(0);
            display.drawRGBBitmap(0, 0, image, 2, 2);
            display.drawEllipse(16, 16, 8, 4, 31);
            display.fillRotatedRect(16, 16, 6, 2, 45, 65535);
            display.setCursor(0, 0); display.setTextSize(1);
            display.setTextColor(65535); display.print("Hi");
            uint64_t time = uint64_t(now);
            float value = hypotf(sinf(time * 0.001f), cosf(time * 0.001f));
            display.drawPixel(0, 31, display.color565(uint8_t(value * 255), 0, 0));
        }'''
        self.assertEqual(scene.validate_function(code), code)

    def test_saved_model_functions_remain_supported(self):
        root = Path(__file__).resolve().parents[1]
        cases = list((root / "experiments/model-verification/2026-11-06").glob("*/candidate.cpp"))
        self.assertEqual(len(cases), 3)
        for case in cases:
            with self.subTest(scene=case.parent.name):
                scene.validate_function(case.read_text())

    def test_composition_preserves_every_protected_byte(self):
        lock = json.loads((build.ROOT / "build-lock.json").read_text())
        original = (build.ROOT / lock["sketch"] / "LightboardBaseline.ino").read_text()
        updated = scene.compose(original, FUNCTION, lock["baseline"]["protected_sha256"])
        a, b = scene.function_span(original)
        c, d = scene.function_span(updated)
        self.assertEqual(original[:a], updated[:c])
        self.assertEqual(original[b:], updated[d:])
        self.assertEqual(scene.protected_hash(original), scene.protected_hash(updated))

    def test_braces_in_comments_strings_and_fence(self):
        code = 'void restState(unsigned long now) { /* } */ const char* label = R"tag({ })tag"; display.fillScreen(0); }'
        self.assertEqual(scene.validate_function('```cpp\n' + code + '\n```'), code)

    def test_forbidden_operations_and_extra_definitions(self):
        bodies = [
            'delay(1000);', 'display.showBuffer();', 'display.setBrightness(0);',
            'auto& other = display;', 'lastFrame = now;', 'timerMux = {};',
            'WiFi.disconnect();', 'new int[10];', 'malloc(10);',
            'Serial.println("test");', '#include <WiFi.h>\n',
            'while (true) {}', 'for (;;) {}', 'system("x");',
            'asm("nop");', 'int* ptr = (int*)0x1000;',
            '// hidden splice \\\n delay(2);',
        ]
        for body in bodies:
            with self.subTest(body=body):
                with self.assertRaises(ValueError):
                    scene.validate_function('void restState(unsigned long now) {\n' + body + '\n}')
        for extra in ['int extra = 1;\n' + FUNCTION, FUNCTION + '\nvoid setup() {}']:
            with self.assertRaises(ValueError):
                scene.validate_function(extra)

    def test_response_provenance_is_verified(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "generation.json"
            path.write_text(json.dumps({"model": "gemini-3.5-flash-lite", "finish_reason": "STOP", "response_text": FUNCTION, "response_sha256": "wrong"}))
            with self.assertRaisesRegex(ValueError, "hash mismatch"):
                scene.load_generation(path)

    def test_rejection_names_the_unsupported_call(self):
        with self.assertRaisesRegex(ValueError, 'unsupported function: unsupportedCall'):
            scene.validate_function('void restState(unsigned long now) { unsupportedCall(); }')

    def test_esp_random_numeric_result_without_esp_control_access(self):
        function = ('void restState(unsigned long now) { '
                    'uint32_t value = esp_random(); '
                    'display.fillScreen(0); '
                    'display.drawPixel(value % 32, 5, display.color565(0, 0, 255)); }')
        self.assertEqual(scene.validate_function(function), function)
        for call in ['esp_restart()', 'esp_fill_random(0, 32)',
                     'bootloader_random_enable()', 'esp_wifi_start()']:
            with self.subTest(call=call), self.assertRaisesRegex(ValueError, 'unsupported function'):
                scene.validate_function('void restState(unsigned long now) { ' + call + '; }')

    def test_elapsed_time_read_without_timer_control(self):
        function = ('void restState(unsigned long now) { '
                    'unsigned long elapsed = millis(); '
                    'display.fillScreen(0); display.drawPixel((elapsed / 100) % 32, 5, 31); }')
        self.assertEqual(scene.validate_function(function), function)
        for call in ['delay(10)', 'timerAlarmWrite(0, 1, true)', 'settimeofday(0, 0)']:
            with self.subTest(call=call), self.assertRaisesRegex(ValueError, 'unsupported function'):
                scene.validate_function('void restState(unsigned long now) { ' + call + '; }')

    def test_exact_recovered_cloud_response_accepts_numeric_rand(self):
        path = Path(__file__).resolve().parents[1] / 'experiments/flash-lite/2026-11-09/cloud-run-42735010470/generation.json'
        record, function = scene.load_generation(path)
        self.assertEqual(record['run_id'], '42735010470')
        self.assertIn('rand()', function)
        self.assertIn('display.drawPixel', function)
        self.assertEqual(record['response_sha256'], scene.digest(record['response_text'].encode()))

    def test_reuse_copies_exact_response_and_preserves_origin(self):
        root = Path(__file__).resolve().parents[1]
        record = root / 'experiments/flash-lite/2026-11-09/cloud-run-42735010470/generation.json'
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / 'generation.json'
            prompt = Path(directory) / 'prompt.txt'
            prompt.write_text('An overflowing heart that keeps giving\n')
            brief = root / 'experiments/flash-lite/2026-11-09/generationBrief.md'
            scene.reuse_generation(record, target, prompt, brief)
            self.assertEqual(record.read_bytes(), target.read_bytes())
            self.assertEqual(json.loads(target.read_text())['run_id'], '42735010470')
            with self.assertRaises(FileExistsError):
                scene.reuse_generation(record, target, prompt, brief)

    def test_reuse_rejects_mismatched_prompt_or_brief(self):
        root = Path(__file__).resolve().parents[1]
        record = root / 'experiments/flash-lite/2026-11-09/cloud-run-42735010470/generation.json'
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / 'generation.json'
            prompt = Path(directory) / 'prompt.txt'
            prompt.write_text('a different prompt')
            with self.assertRaisesRegex(ValueError, 'different prompt'):
                scene.reuse_generation(record, target, prompt, root / 'generationBrief.md')
            prompt.write_text('An overflowing heart that keeps giving')
            brief = Path(directory) / 'brief.md'
            brief.write_text('a changed brief')
            with self.assertRaisesRegex(ValueError, 'different brief'):
                scene.reuse_generation(record, target, prompt, brief)
            self.assertFalse(target.exists())


class BuildTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.work = Path(self.temporary.name)
        self.candidate = self.work / "candidate.cpp"
        self.candidate.write_text(FUNCTION)
        self.artifact = self.work / "candidate-artifact"
        self.baseline_artifact = self.work / "artifact"
        self.baseline_artifact.mkdir()
        (self.baseline_artifact / "keep.txt").write_text("previous baseline")
        self.args = ["build.py", "--candidate", str(self.candidate), "--data-dir", str(self.work / "installed")]

    def invoke(self, compiler):
        def metadata(command):
            if "version" in command:
                return b'{"VersionString":"1.5.1"}'
            return b'{"platforms":[{"id":"esp32:esp32","installed_version":"2.0.17"}]}'
        with patch.object(build, "WORK", self.work), patch.object(sys, "argv", self.args), patch.object(build.subprocess, "check_output", side_effect=metadata), patch.object(build, "run", side_effect=compiler), contextlib.redirect_stdout(io.StringIO()):
            return build.main()

    def export(self, command, capture=False, size=1024):
        output = Path(command[command.index("--output-dir") + 1])
        output.mkdir(parents=True)
        for suffix in ("bin", "bootloader.bin", "partitions.bin"):
            (output / ("LightboardBaseline.ino." + suffix)).write_bytes(b"x" * (size if suffix == "bin" else 8))
        # Check that compilation targets a composed copy, never the baseline itself.
        sketch = Path(command[-1])
        self.assertNotEqual(sketch, build.ROOT / "firmware/LightboardBaseline")
        self.assertIn(FUNCTION, (sketch / "LightboardBaseline.ino").read_text())
        return "Sketch uses 1024 bytes.\nGlobal variables use 21,984 bytes.\n"

    def test_success_creates_checksummed_bundle_and_manifest(self):
        self.assertEqual(self.invoke(self.export), 0)
        report = json.loads((self.artifact / "build-report.json").read_text())
        manifest = json.loads((self.artifact / "manifest.json").read_text())
        self.assertEqual(report["static_dram_bytes_reported"], 21984)
        self.assertFalse(report["model_api_used"])
        self.assertFalse(report["creative_review_required"])
        self.assertFalse(report["published"])
        self.assertFalse(report["uploaded_to_board"])
        self.assertFalse(manifest["ota_enabled"])
        self.assertEqual(manifest["firmware"]["sha256"], build.sha256(self.artifact / manifest["firmware"]["filename"]))
        for line in (self.artifact / "SHA256SUMS").read_text().splitlines():
            digest, name = line.split("  ", 1)
            self.assertEqual(build.sha256(self.artifact / name), digest)
        self.assertEqual((self.baseline_artifact / "keep.txt").read_text(), "previous baseline")

    def test_invalid_candidate_clears_stale_candidate_bundle_before_compiler(self):
        self.artifact.mkdir()
        (self.artifact / "stale.bin").write_bytes(b"old")
        self.candidate.write_text("void setup() {}")
        def compiler(*args, **kwargs):
            self.fail("Invalid code must not reach compilation")
        with self.assertRaises(ValueError):
            self.invoke(compiler)
        self.assertFalse(self.artifact.exists())
        self.assertTrue(self.baseline_artifact.exists())

    def test_generated_build_retains_exact_prompt_and_response(self):
        record = self.work / "generation.json"
        data = {
            "model": "gemini-3.5-flash-lite", "finish_reason": "STOP",
            "response_text": FUNCTION, "response_sha256": scene.digest(FUNCTION.encode()),
            "creative_prompt": "A heartbeat", "submitted_prompt": "Saved brief plus A heartbeat",
        }
        record.write_text(json.dumps(data))
        self.args += ["--generation-record", str(record)]
        self.assertEqual(self.invoke(self.export), 0)
        saved = json.loads((self.artifact / "generation.json").read_text())
        report = json.loads((self.artifact / "build-report.json").read_text())
        self.assertEqual(saved, data)
        self.assertTrue(report["model_api_used"])
        self.assertEqual(report["generation_response_sha256"], data["response_sha256"])
        self.assertFalse(report["model_request_in_this_run"])

    def test_failed_compile_retains_log_without_eligible_bundle(self):
        def failed(command, capture=False):
            raise subprocess.CalledProcessError(1, command, output="real compiler failure")
        with self.assertRaises(subprocess.CalledProcessError):
            self.invoke(failed)
        self.assertFalse(self.artifact.exists())
        self.assertEqual((self.work / "candidate-compile.log").read_text(), "real compiler failure")

    def test_oversized_image_is_not_bundled(self):
        def oversized(command, capture=False):
            return self.export(command, capture, size=1310721)
        with self.assertRaisesRegex(ValueError, "exceeds"):
            self.invoke(oversized)
        self.assertFalse(self.artifact.exists())

    def test_changed_response_cannot_build_as_model_output(self):
        record = self.work / "generation.json"
        different = "void restState(unsigned long now) { display.fillScreen(0); }"
        record.write_text(json.dumps({"model": "gemini-3.5-flash-lite", "finish_reason": "STOP", "response_text": different, "response_sha256": scene.digest(different.encode())}))
        self.args += ["--generation-record", str(record)]
        with self.assertRaisesRegex(ValueError, "differs"):
            self.invoke(lambda *args, **kwargs: self.fail("Mismatched record must stop before compilation"))


if __name__ == "__main__":
    unittest.main()
