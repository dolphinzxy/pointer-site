from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import pymupdf
from docx import Document


def pdf_info(path: Path) -> dict:
    with pymupdf.open(path) as doc:
        text = "\n".join(page.get_text("text") for page in doc)
        image_count = sum(len(page.get_images(full=True)) for page in doc)
        return {
            "pages": doc.page_count,
            "chars": len(text.strip()),
            "image_count": image_count,
            "likely_scanned": len(text.strip()) < max(80, doc.page_count * 40),
            "sample": " ".join(text.split())[:240],
        }


def docx_info(path: Path) -> dict:
    document = Document(path)
    text = "\n".join(paragraph.text for paragraph in document.paragraphs)
    return {"chars": len(text.strip()), "sample": " ".join(text.split())[:240]}


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser()
    parser.add_argument("--pretty", action="store_true")
    args = parser.parse_args()

    course_root = Path(r"C:\Users\Lenovo\Desktop\专业课")
    math_root = Path(r"C:\Users\Lenovo\Desktop\数学")
    groups: dict[str, list[Path]] = {}

    for exam_dir in sorted(course_root.glob("*/Exams")):
        groups[exam_dir.parent.name] = sorted(path for path in exam_dir.rglob("*") if path.is_file())

    math_files: list[Path] = []
    for dirname in ("Finals", "Mid-Finals"):
        target = math_root / dirname
        if target.exists():
            math_files.extend(path for path in target.rglob("*") if path.is_file())
    groups["线性代数"] = sorted(math_files)

    records = []
    for course, files in groups.items():
        for path in files:
            suffix = path.suffix.lower()
            record = {
                "course": course,
                "name": path.name,
                "path": str(path),
                "bytes": path.stat().st_size,
                "extension": suffix,
            }
            try:
                if suffix == ".pdf":
                    record.update(pdf_info(path))
                elif suffix == ".docx":
                    record.update(docx_info(path))
                elif suffix == ".md":
                    text = path.read_text(encoding="utf-8")
                    record.update({"chars": len(text.strip()), "sample": " ".join(text.split())[:240]})
            except Exception as exc:
                record["error"] = str(exc)
            records.append(record)

    print(json.dumps(records, ensure_ascii=False, indent=2 if args.pretty else None))


if __name__ == "__main__":
    main()
