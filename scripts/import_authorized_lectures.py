from __future__ import annotations

import re
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE_PAGES = ROOT / "tmp" / "source-pages"
SOURCE_ASSETS = ROOT / "tmp" / "source-assets"
PUBLIC = ROOT / "public"
COURSES = PUBLIC / "courses"

COURSE_MAP = {
    "systems": "computer-organization",
    "algorithms": "data-structures",
    "database": "database-systems",
    "software": "software-engineering",
    "crypto": "cryptography",
    "linear-algebra": "linear-algebra",
}

REVIEW_COURSES = {
    "algorithms",
    "software",
    "crypto",
    "linear-algebra",
}

SITE_NOTES_ITEM = re.compile(
    r'<li><a class="review-site-notes" href="\.\./\.\./\.\./#notes">网站笔记</a></li>'
)


def rewrite_page(source_slug: str, target_slug: str) -> None:
    html = (SOURCE_PAGES / f"{source_slug}.html").read_text(encoding="utf-8")
    html = html.replace('href="../index.html"', 'href="/"')
    html = SITE_NOTES_ITEM.sub("", html)

    archive_link = (
        f'<a class="course-archive-link" '
        f'href="/courses/{target_slug}/exams/">往年试卷</a>'
    )
    if source_slug in REVIEW_COURSES:
        html = html.replace(
            '<div class="mast-actions">',
            f'<div class="mast-actions">{archive_link}',
            1,
        )
    else:
        html = html.replace(
            '<div class="header-actions">',
            f'<div class="header-actions">{archive_link}',
            1,
        )

    html = html.replace(
        "</head>",
        '<link href="/courses/site-integration.css" rel="stylesheet"/></head>',
        1,
    )

    target_dir = COURSES / target_slug
    target_dir.mkdir(parents=True, exist_ok=True)
    (target_dir / "index.html").write_text(html, encoding="utf-8")

    if source_slug == "systems":
        shutil.copy2(SOURCE_ASSETS / "systems--index-1.js", target_dir / "index-1.js")
    elif source_slug == "database":
        shutil.copy2(SOURCE_ASSETS / "database--index-1.js", target_dir / "index-1.js")
        shutil.copy2(SOURCE_ASSETS / "database--index-2.js", target_dir / "index-2.js")


def copy_shared_assets() -> None:
    COURSES.mkdir(parents=True, exist_ok=True)
    for name in ("site-review.css", "review.css", "reading.css", "reading-nav.js"):
        shutil.copy2(SOURCE_ASSETS / name, COURSES / name)


def copy_database_extensions() -> None:
    target_dir = COURSES / "database-systems"
    for page in ("intro.html", "sql.html"):
        html = (SOURCE_PAGES / page).read_text(encoding="utf-8")
        html = html.replace('href="../index.html"', 'href="/"')
        html = html.replace(
            "</head>",
            '<link href="/courses/site-integration.css" rel="stylesheet"/></head>',
            1,
        )
        (target_dir / page).write_text(html, encoding="utf-8")
    shutil.copy2(SOURCE_ASSETS / "database--intro-1.js", target_dir / "intro-1.js")
    shutil.copy2(SOURCE_ASSETS / "database--sql-1.js", target_dir / "sql-1.js")


def main() -> None:
    copy_shared_assets()
    for source_slug, target_slug in COURSE_MAP.items():
        rewrite_page(source_slug, target_slug)
    copy_database_extensions()
    print(f"Imported {len(COURSE_MAP)} complete lecture pages.")


if __name__ == "__main__":
    main()
