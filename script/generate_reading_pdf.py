import json
import os
import sys

try:
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
    from reportlab.lib.enums import TA_CENTER
    from reportlab.lib.units import mm
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
except ImportError:
    raise SystemExit(
        "reportlab is not installed. Install it with: pip install reportlab "
        "(Debian/Ubuntu package: python3-reportlab)"
    )

# reportlab TTFont reads TrueType glyf outlines only. Noto CJK .ttc files are
# PostScript/CFF collections and are skipped when registration fails.
FONT_CANDIDATES = [
    os.environ.get("SAJU_PDF_FONT"),
    "/usr/share/fonts/truetype/nanum/NanumGothic.ttf",
    "/usr/share/fonts/truetype/nanum/NanumBarunGothic.ttf",
    "/usr/share/fonts/truetype/wqy/wqy-microhei.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansKR-Regular.ttf",
    "/usr/share/fonts/opentype/noto/NotoSansCJKkr-Regular.otf",
    "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
    "/Library/Fonts/Arial Unicode.ttf",
    os.path.expanduser("~/Library/Fonts/Arial Unicode.ttf"),
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
]


def register_korean_font():
    errors = []
    for path in FONT_CANDIDATES:
        if not path or not os.path.exists(path):
            continue
        try:
            kwargs = {"subfontIndex": 0} if path.lower().endswith(".ttc") else {}
            pdfmetrics.registerFont(TTFont("SajuKorean", path, **kwargs))
            return "SajuKorean"
        except Exception as exc:
            errors.append(f"{path}: {exc}")
    detail = "; ".join(errors) if errors else "no candidate file was found"
    raise SystemExit(
        "Korean PDF font could not be loaded. Install a TrueType Hangul font "
        "(Ubuntu: fonts-nanum) or set SAJU_PDF_FONT to a .ttf/.otf file. "
        "Noto CJK .ttc collections use PostScript outlines that reportlab cannot read. "
        f"Tried: {detail}"
    )

data = json.load(sys.stdin)
report = data["report"]
chart = data["chart"]
font_name = register_korean_font()
styles = getSampleStyleSheet()
title = ParagraphStyle("SajuTitle", parent=styles["Title"], fontName=font_name, fontSize=22, leading=30, alignment=TA_CENTER, textColor="#342832", spaceAfter=12)
intro = ParagraphStyle("SajuIntro", parent=styles["BodyText"], fontName=font_name, fontSize=11, leading=18, textColor="#55494c", spaceAfter=12)
heading = ParagraphStyle("SajuHeading", parent=styles["Heading2"], fontName=font_name, fontSize=15, leading=22, textColor="#9b5c68", spaceBefore=15, spaceAfter=7)
body = ParagraphStyle("SajuBody", parent=styles["BodyText"], fontName=font_name, fontSize=10, leading=17, textColor="#342832", spaceAfter=8)
note = ParagraphStyle("SajuNote", parent=body, backColor="#f4e7db", borderColor="#b86d64", borderWidth=0.5, borderPadding=8, spaceBefore=4)
small = ParagraphStyle("SajuSmall", parent=body, fontSize=8, leading=12, textColor="#766c6b")

def safe(value):
    return str(value or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\n", "<br/>")

pillars = chart.get("pillars", {})
story = [Paragraph("SAJU · 당신만을 위한 리딩", title), Paragraph(safe(report.get("introduction")), intro), Paragraph("사주: " + " · ".join(safe(pillars.get(k)) for k in ("year", "month", "day", "hour")), small), Spacer(1, 8)]
for section in report.get("sections", []):
    story += [Paragraph(safe(section.get("title")), heading), Paragraph(safe(section.get("body")), body), Paragraph("<b>실천 포인트</b><br/>" + safe(section.get("takeaway")), note)]
story += [Spacer(1, 14), Paragraph(safe(report.get("disclaimer")), small)]
doc = SimpleDocTemplate(sys.stdout.buffer, pagesize=A4, rightMargin=18*mm, leftMargin=18*mm, topMargin=16*mm, bottomMargin=16*mm, title="SAJU Reading")
doc.build(story)
