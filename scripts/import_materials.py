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
    CourseSource("computer-organization", "计算系统基础Ⅱ", COURSE_ROOT / "计算机组成原理" / "Exams", "期末考试"),
    CourseSource("cryptography", "密码学原理", COURSE_ROOT / "密码学原理" / "Exams", "期末考试"),
    CourseSource("software-engineering", "软件工程与计算2", COURSE_ROOT / "软件工程与计算2" / "Exams", "期末考试"),
    CourseSource("data-structures", "数据结构与算法", COURSE_ROOT / "数据结构与算法" / "Exams", "期末考试"),
    CourseSource("database-systems", "数据库系统概论", COURSE_ROOT / "数据库系统概论" / "Exams", "期末考试"),
    CourseSource("linear-algebra", "线性代数", MATH_ROOT / "Finals", "期末考试"),
    CourseSource("linear-algebra", "线性代数", MATH_ROOT / "Mid-Finals", "期中考试"),
)

TAG_KEYWORDS = {
    "computer-organization": {
        "数据表示": ("补码", "浮点", "IEEE", "进制", "编码", "数据表示"),
        "运算器": ("加法器", "ALU", "运算", "溢出", "乘法", "除法"),
        "存储系统": ("Cache", "cache", "缓存", "主存", "页表", "虚拟存储", "存储"),
        "指令系统": ("指令", "寻址", "操作码", "有效地址", "汇编"),
        "流水线": ("流水线", "冒险", "数据旁路", "CPI", "MIPS"),
        "I/O": ("中断", "DMA", "I/O", "磁盘", "RAID", "总线"),
    },
    "cryptography": {
        "完美保密": ("完美保密", "Vigen", "Caesar", "一次性密码本"),
        "分组密码": ("分组密码", "AES", "DES", "工作模式"),
        "公钥密码": ("RSA", "Diffie", "ElGamal", "公钥", "离散对数"),
        "哈希与MAC": ("Hash", "哈希", "MAC", "生日攻击", "抗碰撞"),
        "数字签名": ("签名", "Signature", "认证"),
        "密码协议": ("协议", "零知识", "挑战", "密钥交换"),
    },
    "software-engineering": {
        "需求工程": ("需求", "用例", "用户需求", "系统需求"),
        "体系结构": ("体系结构", "Controller", "Service", "Repository", "三层"),
        "详细设计": ("顺序图", "类图", "控制策略", "详细设计"),
        "设计模式": ("设计模式", "策略模式", "工厂", "观察者"),
        "软件测试": ("测试", "覆盖", "圈复杂度", "用例"),
        "项目管理": ("项目", "进度", "风险", "配置管理"),
    },
    "data-structures": {
        "复杂度": ("复杂度", "时间", "空间", "O("),
        "线性结构": ("链表", "栈", "队列", "线性表"),
        "树": ("树", "AVL", "堆", "Huffman", "遍历"),
        "图": ("图", "Dijkstra", "Prim", "Floyd", "拓扑"),
        "查找": ("查找", "哈希", "散列", "B-树", "折半"),
        "排序": ("排序", "归并", "快速排序", "堆排序"),
        "算法设计": ("算法", "递归", "分治", "动态规划", "贪心"),
    },
    "database-systems": {
        "数据模型": ("数据模型", "三级模式", "两级映像", "DBMS"),
        "关系代数": ("关系代数", "投影", "选择", "连接", "除法"),
        "SQL": ("SQL", "SELECT", "GRANT", "REVOKE", "视图"),
        "数据库设计": ("E-R", "ER", "主码", "外码", "概念模型"),
        "范式": ("函数依赖", "候选码", "范式", "2NF", "3NF"),
        "事务与恢复": ("事务", "ACID", "日志", "检查点", "恢复"),
        "并发控制": ("并发", "锁", "可串行化", "两段锁", "意向锁"),
        "NoSQL": ("NoSQL", "列族", "图数据库", "文档数据库"),
    },
    "linear-algebra": {
        "行列式": ("行列式", "余子式", "代数余子式", "克拉默"),
        "矩阵与秩": ("矩阵", "秩", "逆矩阵", "伴随矩阵"),
        "线性方程组": ("方程组", "基础解系", "通解", "自由元"),
        "特征值": ("特征值", "特征向量", "对角化", "相似"),
        "二次型": ("二次型", "正定", "惯性指数", "合同"),
        "线性空间": ("线性空间", "基", "维数", "坐标", "过渡矩阵"),
    },
}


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


def knowledge_tags(course_slug: str, text: str) -> list[str]:
    tags = []
    for tag, words in TAG_KEYWORDS.get(course_slug, {}).items():
        if any(word.lower() in text.lower() for word in words):
            tags.append(tag)
    return tags[:4] or ["综合"]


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
    description = f"{course.name} {kind}。"
    copied_source = public_dir / f"{slug}{suffix}"
    pdf_output = public_dir / f"{slug}.pdf"
    public_dir.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, copied_source)

    body = ""
    pages = None
    text_mode = "none"
    extracted_plain = ""
    preview_path = pdf_output if suffix == ".pdf" else None

    try:
        if suffix == ".pdf":
            body, pages, scanned, garbled = pdf_text_and_pages(
                source,
                public_dir / slug,
                f"/materials/{course.slug}/{slug}",
            )
            text_mode = "pdf-image" if scanned or garbled else "full"
            with pymupdf.open(source) as document:
                extracted_plain = "\n".join(page.get_text("text") for page in document)
        elif suffix == ".md":
            body = source.read_text(encoding="utf-8")
            body = re.sub(r"(?m)^#\s+", "## ", body)
            body = re.sub(r"^>\s*\[!NOTE\]\s*", "> ", body, flags=re.MULTILINE)
            body = re.sub(r"(?m)^>\s*查看更多复习资料.*$", "", body)
            body = re.sub(r"(?m)^【\*\*By .*?$\n?", "", body)
            text_mode = "full"
            extracted_plain = body
        elif suffix == ".docx":
            text = docx_text(source)
            body = paragraphs_to_html(text)
            text_mode = "full" if text.strip() else "none"
            extracted_plain = text
        elif suffix in {".doc", ".rtf"}:
            text = office.convert_word(source, pdf_output)
            body = paragraphs_to_html(text)
            text_mode = "full" if text.strip() else "pdf-image"
            extracted_plain = text
        elif suffix == ".ppt":
            body = office.convert_powerpoint(source, pdf_output)
            text_mode = "full" if body.strip() else "pdf-image"
            extracted_plain = body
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
        "knowledgeTags:",
        *[f"  - {yaml_string(tag)}" for tag in knowledge_tags(course.slug, source.stem + "\n" + extracted_plain)],
        "---",
        "",
    ]
    markdown = "\n".join(frontmatter)
    if body.strip():
        markdown += body.strip() + "\n"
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

    topic_index = MATH_ROOT / "线性代数期末复习·按知识点.pdf"
    if topic_index.exists():
        topic_target = PUBLIC_ROOT / "linear-algebra" / "topic-index.pdf"
        topic_target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(topic_index, topic_target)

    print(f"Imported {len(records)} materials")
    for course in dict.fromkeys(record["course"] for record in records):
        count = sum(record["course"] == course for record in records)
        print(f"{course}: {count}")


if __name__ == "__main__":
    main()
