from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for attribute in ("href", "src"):
            value = values.get(attribute)
            if value:
                self.links.append(value)


def resolves(root: Path, page: Path, link: str) -> bool:
    parsed = urlparse(link)
    if parsed.scheme or link.startswith("#"):
        return True
    path_text = unquote(parsed.path)
    if not path_text:
        return True
    target = root / path_text.lstrip("/") if path_text.startswith("/") else page.parent / path_text
    candidates = [target]
    if path_text.endswith("/"):
        candidates.append(target / "index.html")
    elif target.suffix == "":
        candidates.extend([target.with_suffix(".html"), target / "index.html"])
    return any(candidate.exists() for candidate in candidates)


def main() -> None:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "dist").resolve()
    broken: list[tuple[Path, str]] = []
    pages = sorted(root.rglob("*.html"))
    for page in pages:
        parser = LinkParser()
        parser.feed(page.read_text(encoding="utf-8"))
        for link in parser.links:
            if not resolves(root, page, link):
                broken.append((page.relative_to(root), link))
    print(f"Checked {len(pages)} HTML files")
    print(f"Broken internal links: {len(broken)}")
    for page, link in broken[:50]:
        print(f"{page}: {link}")
    if broken:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
