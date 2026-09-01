import json
import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

data = json.load(sys.stdin)
report = data["report"]
chart = data["chart"]
font_paths = [
    "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
font_path = next((path for path in font_paths if os.path.exists(path)), None)
if font_path:
    pdfmetrics.registerFont(TTFont("SajuKorean", font_path))
font_name = "SajuKorean" if font_path else "Helvetica"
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
