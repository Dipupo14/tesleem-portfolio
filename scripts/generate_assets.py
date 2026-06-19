from math import sin
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def create_hero_visual() -> None:
    width, height = 900, 1100
    image = Image.new("RGB", (width, height), "#05070d")
    pixels = image.load()

    for y in range(height):
        for x in range(width):
            nx = x / width
            ny = y / height
            glow = max(0, 1 - ((nx - 0.62) ** 2 + (ny - 0.28) ** 2) * 5.2)
            wave = (sin((nx * 18) + (ny * 8)) + 1) * 0.5
            blue = int(18 + 92 * glow + 20 * wave)
            cyan = int(22 + 110 * glow)
            pixels[x, y] = (5 + int(12 * glow), 9 + int(18 * glow), min(210, blue + cyan // 3))

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    for i in range(0, width, 72):
        draw.line((i, 0, i - 260, height), fill=(56, 189, 248, 28), width=1)
    for j in range(70, height, 92):
        draw.line((0, j, width, j - 180), fill=(37, 99, 235, 24), width=1)

    for radius, alpha in [(330, 30), (250, 44), (170, 62)]:
        draw.ellipse(
            (width * 0.50 - radius, height * 0.30 - radius, width * 0.50 + radius, height * 0.30 + radius),
            outline=(56, 189, 248, alpha),
            width=3,
        )

    draw.rounded_rectangle((150, 690, 750, 925), radius=38, fill=(3, 10, 24, 190), outline=(56, 189, 248, 90), width=2)
    for idx, line_width in enumerate([380, 510, 430, 300]):
        y = 742 + idx * 42
        draw.rounded_rectangle((205, y, 205 + line_width, y + 13), radius=7, fill=(56, 189, 248, 145))
    draw.ellipse((330, 175, 570, 415), fill=(8, 18, 38, 230), outline=(125, 211, 252, 130), width=3)
    draw.rounded_rectangle((290, 410, 610, 655), radius=150, fill=(8, 18, 38, 230), outline=(37, 99, 235, 120), width=3)

    blurred = overlay.filter(ImageFilter.GaussianBlur(0.25))
    image = Image.alpha_composite(image.convert("RGBA"), blurred)
    image.save(PUBLIC / "hero-visual.png")


def create_cv() -> None:
    doc = SimpleDocTemplate(str(PUBLIC / "cv.pdf"), pagesize=letter, rightMargin=54, leftMargin=54, topMargin=54, bottomMargin=54)
    styles = getSampleStyleSheet()
    styles["Title"].textColor = colors.HexColor("#0f172a")
    styles["Heading2"].textColor = colors.HexColor("#2563eb")
    styles["BodyText"].fontSize = 10.5
    styles["BodyText"].leading = 15

    story = [
        Paragraph("Tesleem Oladipupo Esuola", styles["Title"]),
        Paragraph(
            "Web Developer | Applied Chemistry Graduate | AI & Machine Learning Enthusiast",
            styles["BodyText"],
        ),
        Spacer(1, 18),
        Paragraph("Summary", styles["Heading2"]),
        Paragraph(
            "Web developer with a B.Sc. in Applied Chemistry from Usmanu Danfodiyo University, Sokoto. Experienced in scientific research, teaching, laboratory work, and interested in artificial intelligence and machine learning.",
            styles["BodyText"],
        ),
        Spacer(1, 12),
        Paragraph("Skills", styles["Heading2"]),
        Paragraph(
            "Web Development, React, Next.js, TypeScript, Tailwind CSS, Scientific Research, Laboratory Work, AI & Machine Learning",
            styles["BodyText"],
        ),
        Spacer(1, 12),
        Paragraph("Education", styles["Heading2"]),
        Paragraph("B.Sc. Applied Chemistry - Usmanu Danfodiyo University, Sokoto (2018-2023)", styles["BodyText"]),
        Spacer(1, 12),
        Paragraph("Achievements", styles["Heading2"]),
        Paragraph(
            "Presented final year project at the 8th Annual Symposium of the American Chemical Society. Diploma in Business Analysis and ISO Management.",
            styles["BodyText"],
        ),
    ]
    doc.build(story)


if __name__ == "__main__":
    PUBLIC.mkdir(parents=True, exist_ok=True)
    create_hero_visual()
    create_cv()
