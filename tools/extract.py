import sys, json, hashlib, os
from pptx import Presentation
from pptx.util import Emu
src, outdir = sys.argv[1], sys.argv[2]
prs = Presentation(src)
W, H = prs.slide_width, prs.slide_height
slides = []; seen = {}
def walk(shapes):
    for sh in shapes:
        if sh.shape_type == 6:  # group
            yield from walk(sh.shapes)
        else:
            yield sh
for i, s in enumerate(prs.slides, 1):
    items = []
    for sh in walk(s.shapes):
        box = None
        if sh.left is not None:
            box = [round(sh.left/W,4), round(sh.top/H,4), round(sh.width/W,4), round(sh.height/H,4)]
        descr = sh._element.xpath('.//p:cNvPr/@descr') if hasattr(sh._element,'xpath') else []
        descr = descr[0] if descr else ''
        if sh.shape_type == 13:  # picture
            blob = sh.image.blob; h = hashlib.md5(blob).hexdigest()[:10]
            name = seen.get(h)
            if not name:
                name = f"{h}.{sh.image.ext}"; seen[h] = name
                open(os.path.join(outdir, 'assets/img', name), 'wb').write(blob)
            kind = 'equation' if sh.name.lower().startswith('equation') or ('\\' in descr and len(descr) < 600) else 'figure'
            items.append({'type': kind, 'src': 'assets/img/'+name, 'alt': descr, 'latex': descr if kind=='equation' else None, 'box': box})
        elif sh.has_text_frame and sh.text_frame.text.strip():
            items.append({'type': 'text', 'text': sh.text_frame.text.strip(), 'box': box})
    notes = s.notes_slide.notes_text_frame.text.strip() if s.has_notes_slide else ''
    slides.append({'n': i, 'items': items, 'notes': notes})
json.dump({'slideSize': [W, H], 'slides': slides}, open(os.path.join(outdir, 'data/deck.raw.json'), 'w'), ensure_ascii=False, indent=1)
eq = sum(1 for s in slides for it in s['items'] if it['type']=='equation')
fig = sum(1 for s in slides for it in s['items'] if it['type']=='figure')
print(len(slides), 'slides;', eq, 'equations;', fig, 'figures;', len(seen), 'unique images;', sum(1 for s in slides if s['notes']), 'with notes')
