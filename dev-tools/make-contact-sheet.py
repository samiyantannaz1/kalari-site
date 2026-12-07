from PIL import Image, ImageOps, ImageDraw
from pathlib import Path

folder = Path("public/images/style-lab")
files = sorted(folder.glob("*.png"))

thumb_w, thumb_h = 360, 230
label_h = 35
cols = 2
rows = (len(files) + cols - 1) // cols

sheet = Image.new("RGB", (cols * thumb_w, rows * (thumb_h + label_h)), "#20252d")
draw = ImageDraw.Draw(sheet)

for i, path in enumerate(files):
    img = Image.open(path).convert("RGB")
    img.thumbnail((thumb_w - 12, thumb_h - 12))
    tile = Image.new("RGB", (thumb_w, thumb_h), "#111820")
    tile.paste(img, ((thumb_w - img.width) // 2, (thumb_h - img.height) // 2))
    x = (i % cols) * thumb_w
    y = (i // cols) * (thumb_h + label_h)
    sheet.paste(tile, (x, y))
    draw.text((x + 10, y + thumb_h + 8), path.name, fill="white")

sheet.save("style-lab-contact-sheet.jpg", quality=90)
print("Created: style-lab-contact-sheet.jpg")
