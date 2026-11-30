"""Offline checks of paths consumed by GitHub checkout and Apps Script."""
from pathlib import Path
import re
import unittest

PROJECT = Path(__file__).resolve().parents[1]
REPOSITORY = PROJECT.parent


class RepositoryLayoutTests(unittest.TestCase):
    def test_all_lightboard_workflow_paths_exist_in_the_repository(self):
        workflows = sorted((REPOSITORY / '.github/workflows').glob('lightboard-*.yml'))
        self.assertTrue(workflows)
        for workflow in workflows:
            text = workflow.read_text()
            with self.subTest(workflow=workflow.name):
                self.assertNotIn('Week-8/LightBoard_Prompter', text)
                directories = re.findall(r'^\s+working-directory: (\S+)', text, re.M)
                self.assertEqual(directories, [PROJECT.name])
                # Both literal sparse-checkout forms used by these workflows.
                paths = re.findall(r'^\s+/(LightBoard_Prompter/\S+)', text, re.M)
                paths += re.findall(r'^\s+sparse-checkout: (LightBoard_Prompter/\S+)', text, re.M)
                self.assertTrue(paths, 'Workflow must check out its inputs')
                for path in paths:
                    self.assertTrue((REPOSITORY / path).exists(), path)
                # Artifact output paths are created by the build, not checked in.
                for path in re.findall(r'^\s+path: (LightBoard_Prompter/\S+)', text, re.M):
                    self.assertTrue(path.startswith(PROJECT.name + '/.build/'), path)

    def test_apps_script_repository_files_exist(self):
        paths = []
        for name in ('Automatic.gs', 'GitHub.gs', 'PromptLab.gs'):
            text = (PROJECT / 'email' / name).read_text()
            paths += re.findall(r"lbghCheckFile_\(snapshot, '([^']+)'", text)
            paths += re.findall(r"'/contents/(LightBoard_Prompter/[^'?]+)\?ref=", text)
        self.assertGreaterEqual(len(paths), 6)
        for path in paths:
            with self.subTest(path=path):
                self.assertTrue((REPOSITORY / path).is_file(), path)


if __name__ == '__main__':
    unittest.main()
