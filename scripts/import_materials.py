from __future__ import annotations

import hashlib
import html
import re
import shutil
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

import pymupdf
from docx import Document


PROJECT_ROOT = Path(__file__).resolve().parents[1]
CONTENT_ROOT = PROJECT_ROOT / "src" / "content" / "materials"
PUBLIC_ROOT = PROJECT_ROOT / "public" / "materials"
COURSE_ROOT = Path(r"C:\Users\Lenovo\Desktop\专业课")
MATH_ROOT = Path(r"C:\Users\Lenovo\Desktop\数学")


@dataclass(frozen=True)
class CourseSource:
    slug: str
    name: str
    folder: Path
    section: str


COURSES = (
    CourseSource("computer-organization", "计算机组成原理", COURSE_ROOT / "计算机组成原理" / "Exams", "期末考试"),
    CourseSource("cryptography", "密码学原理", COURSE_ROOT / "密码学原理" / "Exams", "期末考试"),
    CourseSource("software-engineering", "软件工程与计算2", COURSE_ROOT / "软件工程与计算2" / "Exams", "期末考试"),
    CourseSource("data-structures", "数据结构与算法", COURSE_ROOT / "数据结构与算法" / "Exams", "期末考试"),
    CourseSource("database-systems", "数据库系统概论", COURSE_ROOT / "数据库系统概论" / "Exams", "期末考试"),
    CourseSource("linear-algebra", "线性代数", MATH_ROOT / "Finals", "期末考试"),
    CourseSource("linear-algebra", "线性代数", MATH_ROOT / "Mid-Finals", "期中考试"),
)


def safe_text(value: str) -> str:
    return " ".join(value.replace("\u0000", "").split())


def yaml_string(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def slugify(value: str) -> str:
    value = value.replace("&", " and ")
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value).strip("-").lower()
    return value or "material"


def detect_year(name: str) -> int | None:
    match = re.search(r"(20\d{2})", name)
    return int(match.group(1)) if match else None


def material_kind(name: str, section: str) -> str:
    lowered = name.lower()
    is_answer = any(token in lowered for token in ("ans", "solution", "答案", "解析"))
    is_midterm = "mid" in lowered or "期中" in name or "期中" in section
    if is_answer and is_midterm:
        return "期中答案与解析"
    if is_answer:
        return "期末答案与解析"
    if is_midterm:
        return "期中真题"
    return "期末真题"


def text_quality(text: str, pages: int) -> tuple[bool, bool]:
    compact = text.strip()
    likely_scanned = len(compact) < max(80, pages * 40)
    cjk = sum("\u4e00" <= ch <= "\u9fff" for ch in compact)
    latin1 = sum(0x80 <= ord(ch) <= 0xFF for ch in compact)
    replacement = compact.count("\ufffd")
    likely_garbled = bool(compact) and (
        replacement > 3
        or (latin1 > max(8, len(compact) * 0.04) and cjk < max(2, len(compact) * 0.01))
    )
    return likely_scanned, likely_garbled


def paragraphs_to_html(text: str) -> str:
    chunks = [safe_text(chunk) for chunk in re.split(r"\n\s*\n+", text) if safe_text(chunk)]
    if not chunks:
        return ""
    result = ['<div class="paper-text">']
    for chunk in chunks:
        result.append(f"<p>{html.escape(chunk)}</p>")
    result.append("</div>")
    return "\n".join(result)


def pdf_text_and_pages(path: Path, image_dir: Path, web_dir: str) -> tuple[str, int, bool, bool]:
    with pymupdf.open(path) as doc:
        pages = doc.page_count
        page_blocks: list[str] = []
        for page in doc:
            blocks = sorted(page.get_text("blocks"), key=lambda block: (round(block[1], 1), block[0]))
            page_text = "\n".join(block[4].strip() for block in blocks if block[4].strip())
            if page_text:
                page_blocks.append(f"## 第 {page.number + 1} 页\n\n{paragraphs_to_html(page_text)}")
        text = "\n\n".join(page_blocks)
        plain = "\n".join(str(block[4]) for page in doc for block in page.get_text("blocks"))
    scanned, garbled = text_quality(plain, pages)
    if scanned or garbled:
        image_dir.mkdir(parents=True, exist_ok=True)
        page_blocks = []
        with pymupdf.open(path) as doc:
            for page in doc:
                image_name = f"page-{page.number + 1:03d}.jpg"
                image_path = image_dir / image_name
                pixmap = page.get_pixmap(matrix=pymupdf.Matrix(1.35, 1.35), alpha=False)
                pixmap.save(image_path, jpg_quality=78)
                page_blocks.append(
                    f'<figure class="exam-page-image">'
                    f'<img src="{web_dir}/{image_name}" alt="第 {page.number + 1} 页" loading="lazy">'
                    f"</figure>"
                )
        text = '<div class="page-images">' + "\n".join(page_blocks) + "</div>"
    return text, pages, scanned, garbled


def docx_text(path: Path) -> str:
    document = Document(path)
    lines: list[str] = []
    for paragraph in document.paragraphs:
        value = safe_text(paragraph.text)
        if value:
            lines.append(value)
    for table in document.tables:
        for row in table.rows:
            values = [safe_text(cell.text) for cell in row.cells]
            if any(values):
                lines.append(" | ".join(values))
    return "\n\n".join(lines)


class OfficeConverters:
    def __init__(self) -> None:
        self.word = None
        self.powerpoint = None

    def convert_word(self, source: Path, pdf_output: Path) -> str:
        if self.word is None:
            import win32com.client

            self.word = win32com.client.DispatchEx("Word.Application")
            self.word.Visible = False
            self.word.DisplayAlerts = 0
        document = self.word.Documents.Open(str(source), ReadOnly=True, AddToRecentFiles=False)
        try:
            text = str(document.Content.Text)
            pdf_output.parent.mkdir(parents=True, exist_ok=True)
            document.SaveAs2(str(pdf_output), FileFormat=17)
            return text.replace("\r", "\n")
        finally:
            document.Close(False)

    def convert_powerpoint(self, source: Path, pdf_output: Path) -> str:
        text_output = pdf_output.with_suffix(".txt")
        subprocess.run(
            [
                "pwsh.exe",
                "-NoProfile",
                "-ExecutionPolicy",
                "Bypass",
                "-File",
                str(PROJECT_ROOT / "scripts" / "convert_ppt.ps1"),
                "-Source",
                str(source),
                "-PdfOutput",
                str(pdf_output),
                "-TextOutput",
                str(text_output),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        text = text_output.read_text(encoding="utf-8-sig")
        text_output.unlink(missing_ok=True)
        return text

    def close(self) -> None:
        if self.word is not None:
            self.word.Quit()
        if self.powerpoint is not None:
            self.powerpoint.Quit()


def scan_sources() -> list[tuple[CourseSource, Path]]:
    sources: list[tuple[CourseSource, Path]] = []
    for course in COURSES:
        if not course.folder.exists():
            continue
        for path in sorted(course.folder.rglob("*")):
            if path.is_file() and not path.name.startswith("~$"):
                sources.append((course, path))
    return sources


def write_material(
    course: CourseSource,
    source: Path,
    slug: str,
    output_dir: Path,
    public_dir: Path,
    office: OfficeConverters,
) -> dict:
    suffix = source.suffix.lower()
    year = detect_year(source.stem)
    kind = material_kind(source.stem, course.section)
    title = f"{course.name}｜{source.stem}"
    description = f"{course.name}课程资料，提供网页正文和原始文件阅读。"
    copied_source = public_dir / f"{slug}{suffix}"
    pdf_output = public_dir / f"{slug}.pdf"
    public_dir.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, copied_source)

    body = ""
    pages = None
    text_mode = "none"
    preview_path = pdf_output if suffix == ".pdf" else None

    try:
        if suffix == ".pdf":
            body, pages, scanned, garbled = pdf_text_and_pages(
                source,
                public_dir / slug,
                f"/materials/{course.slug}/{slug}",
            )
            text_mode = "pdf-image" if scanned or garbled else "full"
        elif suffix == ".md":
            body = source.read_text(encoding="utf-8")
            body = re.sub(r"^>\s*\[!NOTE\]\s*", "> ", body, flags=re.MULTILINE)
            text_mode = "full"
        elif suffix == ".docx":
            text = docx_text(source)
            body = paragraphs_to_html(text)
            text_mode = "full" if text.strip() else "none"
        elif suffix in {".doc", ".rtf"}:
            text = office.convert_word(source, pdf_output)
            body = paragraphs_to_html(text)
            text_mode = "full" if text.strip() else "pdf-image"
        elif suffix == ".ppt":
            body = office.convert_powerpoint(source, pdf_output)
            text_mode = "full" if body.strip() else "pdf-image"
        else:
            text_mode = "none"
    except Exception as exc:
        body = ""
        text_mode = "pdf-image" if suffix == ".pdf" else "none"
        print(f"WARN {source}: {exc}", file=sys.stderr)

    preview_url = ""
    preview_candidate = pdf_output if suffix != ".pdf" else copied_source
    if preview_candidate.exists():
        preview_url = "/" + preview_candidate.relative_to(PROJECT_ROOT / "public").as_posix()

    frontmatter = [
        "---",
        f"title: {yaml_string(title)}",
        f"description: {yaml_string(description)}",
        "pubDate: 2026-12-08",
        f"course: {yaml_string(course.name)}",
        f"courseSlug: {yaml_string(course.slug)}",
        f"category: {yaml_string(kind)}",
        f"year: {year if year is not None else 'null'}",
        f"originalName: {yaml_string(source.name)}",
        f"fileUrl: {yaml_string('/' + copied_source.relative_to(PROJECT_ROOT / 'public').as_posix())}",
        f"previewUrl: {yaml_string(preview_url)}",
        f"fileFormat: {yaml_string(suffix.lstrip('.'))}",
        f"pageCount: {pages if pages is not None else 'null'}",
        f"textMode: {yaml_string(text_mode)}",
        "---",
        "",
    ]
    markdown = "\n".join(frontmatter)
    if body.strip():
        markdown += body.strip() + "\n"
    else:
        markdown += '<p class="material-reader-note">使用页面顶部的原文阅读器查看完整内容。</p>\n'
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / f"{slug}.md").write_text(markdown, encoding="utf-8")

    return {
        "course": course.name,
        "courseSlug": course.slug,
        "name": source.name,
        "slug": slug,
        "category": kind,
        "year": year,
        "format": suffix.lstrip("."),
        "pages": pages,
        "textMode": text_mode,
    }


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    if CONTENT_ROOT.exists():
        shutil.rmtree(CONTENT_ROOT)
    if PUBLIC_ROOT.exists():
        shutil.rmtree(PUBLIC_ROOT)

    CONTENT_ROOT.mkdir(parents=True)
    PUBLIC_ROOT.mkdir(parents=True)

    office = OfficeConverters()
    records = []
    used_slugs: dict[tuple[str, str], int] = {}
    try:
        for course, source in scan_sources():
            base = slugify(source.stem)
            key = (course.slug, base)
            used_slugs[key] = used_slugs.get(key, 0) + 1
            if used_slugs[key] > 1:
                base = f"{base}-{hashlib.sha1(source.name.encode('utf-8')).hexdigest()[:6]}"
            records.append(
                write_material(
                    course,
                    source,
                    base,
                    CONTENT_ROOT / course.slug,
                    PUBLIC_ROOT / course.slug,
                    office,
                )
            )
    finally:
        office.close()

    print(f"Imported {len(records)} materials")
    for course in dict.fromkeys(record["course"] for record in records):
        count = sum(record["course"] == course for record in records)
        print(f"{course}: {count}")


if __name__ == "__main__":
    main()
