"""Check the static release using only Python's standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import re

DIST = Path(__file__).resolve().parents[1] / "dist"
errors = []
count = 0


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.local_fragments = []

    def handle_starttag(self, tag, pairs):
        global count
        attrs = dict(pairs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                errors.append(f"{self.path}: duplicate ID {element_id}")
            self.ids.add(element_id)
        if tag == "img" and "alt" not in attrs:
            errors.append(f"{self.path}: image missing alternative")
        for attr in ("src", "href", "srcset", "poster"):
            value = attrs.get(attr)
            if not value:
                continue
            for entry in value.split(",") if attr == "srcset" else [value]:
                link = urlsplit(entry.strip().split()[0])
                if link.scheme or link.netloc:
                    continue
                if not link.path:
                    if link.fragment:
                        self.local_fragments.append(link.fragment)
                    continue
                child = self.path.parent / link.path
                if child.is_dir():
                    child = child / "index.html"
                if not child.is_file():
                    errors.append(f"{self.path}: missing {link.path}")
                count += 1


for html in DIST.rglob("*.html"):
    parser = Document(html)
    parser.feed(html.read_text())
    for target in parser.local_fragments:
        if target not in parser.ids:
            errors.append(f"{html}: unresolved #{target}")
for sheet in DIST.rglob("*.css"):
    for url in re.findall(r"url\(['\"]?([^'\")]+)", sheet.read_text()):
        if url.startswith(("data:", "#")):
            continue
        if not (sheet.parent / url).is_file():
            errors.append(f"{sheet}: missing {url}")
captions = (DIST / "assets/film/captions.vtt").read_text()
cues = re.findall(r"(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})", captions)
if len(cues) != 6 or cues[0][0] != "00:00:00.000" or cues[-1][1] != "00:00:42.000" or any(
    previous[1] != following[0] for previous, following in zip(cues, cues[1:])
):
    errors.append("Captions must have six contiguous cues covering the film.")
if list(DIST.glob("qa-*")):
    errors.append("Temporary browser QA files found in release.")
if errors:
    raise SystemExit("\n".join(errors))
print(f"Static release passed: {count} local HTML references, CSS URLs, fragment targets, image alternatives and captions.")

