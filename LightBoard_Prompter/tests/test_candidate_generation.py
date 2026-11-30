"""Offline checks for the review-only API client. No real requests."""
import base64
import contextlib
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch, MagicMock
import urllib.error

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import generate_candidate as client


class CandidateTests(unittest.TestCase):
    def response(self, text="void restState(unsigned long now) {}", finish="STOP"):
        data = {"candidates": [{"finishReason": finish, "content": {"parts": [{"text": text}]}}]}
        response = MagicMock()
        response.__enter__.return_value.read.return_value = json.dumps(data).encode()
        return response

    def test_one_post_with_fixed_model_and_no_tools(self):
        opener = MagicMock()
        opener.open.return_value = self.response()
        with patch.object(client.urllib.request, "build_opener", return_value=opener):
            result = client.generate("private-test-key", "creative brief")
        opener.open.assert_called_once()
        req = opener.open.call_args.args[0]
        body = json.loads(req.data)
        self.assertTrue(req.full_url.endswith("/gemini-4-hydrogen:generateContent"))
        self.assertNotIn("private-test-key", req.full_url)
        self.assertNotIn("private-test-key", req.data.decode())
        self.assertEqual(body["generationConfig"]["thinkingConfig"]["thinkingLevel"], "high")
        self.assertEqual(body["generationConfig"]["maxOutputTokens"], 65536)
        self.assertEqual(result["model"], "gemini-4-hydrogen")
        self.assertEqual(result["thinking_level"], "high")
        self.assertEqual(body["generationConfig"]["candidateCount"], 1)
        self.assertNotIn("tools", body)
        self.assertEqual(result['request'], client.request_spec('creative brief'))
        self.assertEqual(body, result['request']['body'])
        self.assertNotIn('private-test-key', json.dumps(result['request']))
        self.assertEqual(opener.open.call_args.kwargs["timeout"], 600)
        self.assertFalse(result["compiled"])
        self.assertFalse(result["uploaded_to_board"])

    def test_truncation_is_rejected(self):
        opener = MagicMock()
        opener.open.return_value = self.response(finish="MAX_TOKENS")
        with patch.object(client.urllib.request, "build_opener", return_value=opener):
            with self.assertRaisesRegex(ValueError, "complete single candidate"):
                client.generate("private-test-key", "brief")

    def test_larger_complete_response_survives_client_and_scene_boundary(self):
        from cloud import scene
        source = 'void restState(unsigned long now) { /*' + 'x' * 70000 + '*/ display.fillScreen(0); }'
        opener = MagicMock()
        opener.open.return_value = self.response(source)
        with patch.object(client.urllib.request, "build_opener", return_value=opener):
            result = client.generate("private-test-key", "brief")
        with tempfile.TemporaryDirectory() as directory:
            record = Path(directory) / 'generation.json'
            record.write_text(json.dumps(result))
            self.assertEqual(scene.load_generation(record)[1], source)
            result['model'] = 'unreviewed-model'
            record.write_text(json.dumps(result))
            with self.assertRaisesRegex(ValueError, 'unexpected model'):
                scene.load_generation(record)
        opener.open.assert_called_once()

    def test_candidate_byte_bound_remains_enforced(self):
        from cloud import scene
        source = 'x' * (client.MAX_CANDIDATE_BYTES + 1)
        opener = MagicMock()
        opener.open.return_value = self.response(source)
        with patch.object(client.urllib.request, "build_opener", return_value=opener):
            with self.assertRaisesRegex(ValueError, 'oversized candidate'):
                client.generate('private-test-key', 'brief')
        with self.assertRaisesRegex(ValueError, 'oversized candidate'):
            scene.validate_function(source)

    def test_response_containing_actual_key_is_rejected(self):
        opener = MagicMock()
        opener.open.return_value = self.response("AQ-test-modern-secret")
        with patch.object(client.urllib.request, "build_opener", return_value=opener):
            with self.assertRaisesRegex(ValueError, "credential") as error:
                client.generate("AQ-test-modern-secret", "brief")
        self.assertNotIn("AQ-test-modern-secret", str(error.exception))

    def test_capacity_error_is_redacted_and_not_retried(self):
        body = io.BytesIO(json.dumps({"error": {"message": "limit AQ-test-modern-secret"}}).encode())
        opener = MagicMock()
        opener.open.side_effect = urllib.error.HTTPError("https://example.test", 429, "limit", {}, body)
        with patch.object(client.urllib.request, "build_opener", return_value=opener):
            with self.assertRaisesRegex(ValueError, "HTTP 429") as error:
                client.generate("AQ-test-modern-secret", "brief")
        self.assertNotIn("AQ-test-modern-secret", str(error.exception))
        self.assertIn("[REDACTED]", str(error.exception))
        opener.open.assert_called_once()
        self.assertTrue(body.closed)

    def test_redirect_is_refused(self):
        self.assertIsNone(client.NoRedirect().redirect_request(None, None, 302, "redirect", {}, "https://other.test"))

    def test_actions_key_requires_actions_and_nonempty_secret(self):
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaises(ValueError):
                client.load_key(True)
        with patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}, clear=True):
            with self.assertRaises(ValueError):
                client.load_key(True)

    def test_existing_output_stops_before_key_or_network(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "existing.json"
            output.write_text("preserved")
            with patch.object(sys, "argv", ["generate_candidate.py", "--prompt-file", "unused", "--output", str(output)]):
                with patch.object(client, "load_key") as key, patch.object(client, "generate") as generate:
                    with self.assertRaisesRegex(ValueError, "already exists"):
                        client.main()
                    key.assert_not_called()
                    generate.assert_not_called()
            self.assertEqual(output.read_text(), "preserved")

    def test_current_brief_keeps_runtime_contract_and_exact_prompt(self):
        root = Path(__file__).resolve().parents[1]
        prompt, creative = client.load_prompt(
            root / "generationBrief.md",
            root / "experiments/flash-lite/2026-11-09/overflowing-heart/creative-prompt.txt",
        )
        self.assertEqual(creative, "An overflowing heart that keeps giving")
        self.assertIn("void restState(unsigned long now)", prompt)
        self.assertIn("33 ms", prompt)
        self.assertIn("Render a complete frame", prompt)
        self.assertIn("panel-wide brightness", prompt)
        brief = (root / "generationBrief.md").read_text().split("```text\n", 1)[1].split("```", 1)[0].strip()
        self.assertLessEqual(len(brief.encode()), 4000)  # Shared Prompt Lab input limit.
        self.assertEqual(prompt, brief.replace("{{creative_prompt}}", creative))
        self.assertNotIn("{{creative_prompt}}", prompt)

    def test_diagnostic_transport_preserves_source_without_raw_workflow_commands(self):
        root = Path(__file__).resolve().parents[1]
        source = 'void restState(unsigned long now) { /* ::add-mask::untrusted */ }'
        opener = MagicMock()
        opener.open.return_value = self.response(source)
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / 'generation.json'
            args = ['generate_candidate.py', '--actions-secret', '--log-result',
                    '--brief', str(root / 'generationBrief.md'),
                    '--prompt-file', str(root / 'experiments/flash-lite/2026-11-09/overflowing-heart/creative-prompt.txt'),
                    '--output', str(output)]
            log = io.StringIO()
            with patch.object(sys, 'argv', args), patch.dict(os.environ, {'GITHUB_ACTIONS': 'true', 'GEMINI_API_KEY': 'AQ-offline-test-key'}, clear=True), patch.object(client.urllib.request, 'build_opener', return_value=opener), contextlib.redirect_stdout(log):
                self.assertEqual(client.main(), 0)
            chunks = [line.split(' ', 1)[1] for line in log.getvalue().splitlines() if line.startswith('LIGHTBOARD_CANDIDATE_DATA ')]
            recovered = json.loads(base64.b64decode(''.join(chunks)))
            self.assertEqual(recovered, json.loads(output.read_text()))
            self.assertEqual(recovered['response_text'], source)
            self.assertNotIn('::add-mask::', log.getvalue())
            self.assertNotIn('AQ-offline-test-key', log.getvalue())
            self.assertNotIn('AQ-offline-test-key', output.read_text())
            opener.open.assert_called_once()


if __name__ == "__main__":
    unittest.main()
