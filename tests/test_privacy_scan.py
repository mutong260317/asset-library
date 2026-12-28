"""Privacy guard: this is a public repository.

Fail if personal identifiers are committed in Markdown docs again:
Feishu chat/user/message IDs, Feishu document links, or Windows local
paths. Real values belong in .local/ (gitignored), never in the repo.
Runs under the existing CI unittest step, so no workflow change needed.
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

PATTERNS = {
    "feishu id": re.compile(r"o[cum]_[A-Za-z0-9]{16,}"),
    "feishu doc link": re.compile(
        r"https?://[A-Za-z0-9.-]*(?:feishu\.cn|larksuite\.com)"
        r"/(?:docx|docs|wiki|sheets|base)/"
    ),
    "windows local path": re.compile(r"(?<![A-Za-z0-9])[A-Za-z]:\\"),
}


def markdown_files():
    for path in sorted(ROOT.rglob("*.md")):
        if ".git" in path.parts or ".local" in path.parts:
            continue
        yield path


class PrivacyScanTest(unittest.TestCase):
    def test_no_personal_identifiers_in_docs(self):
        offenders = []
        for path in markdown_files():
            text = path.read_text(encoding="utf-8", errors="ignore")
            for label, pattern in PATTERNS.items():
                if pattern.search(text):
                    offenders.append(f"{path.relative_to(ROOT)}: {label}")
        self.assertEqual(
            offenders,
            [],
            "Personal identifiers in a public repo; redact them and keep "
            "real values in .local/: " + "; ".join(offenders),
        )


if __name__ == "__main__":
    unittest.main()
