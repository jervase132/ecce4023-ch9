import sys, json, html
from pptx import Presentation
from lxml import etree
src, rawjson, outjson = sys.argv[1:4]
prs = Presentation(src)
d = json.load(open(rawjson))
ns = {'a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
def walk(shapes):
    for sh in shapes:
        if sh.shape_type == 6: yield from walk(sh.shapes)
        else: yield sh
def run_html(r):
    t = html.escape(r.text)
    rPr = r._r.find('a:rPr', ns)
    if rPr is not None:
        bl = int(rPr.get('baseline', '0'))
        if bl > 0: t = f'<sup>{t}</sup>'
        elif bl < 0: t = f'<sub>{t}</sub>'
        if rPr.get('i') == '1': t = f'<i>{t}</i>'
    return t
for s, ds in zip(prs.slides, d['slides']):
    texts = [sh for sh in walk(s.shapes) if sh.shape_type != 13 and sh.has_text_frame and sh.text_frame.text.strip()]
    ti = [it for it in ds['items'] if it['type'] == 'text']
    assert len(texts) == len(ti), (ds['n'], len(texts), len(ti))
    for sh, it in zip(texts, ti):
        paras = []; sizes = []; bold = False
        for p in sh.text_frame.paragraphs:
            h = ''.join(run_html(r) for r in p.runs).strip()
            for r in p.runs:
                if r.font.size: sizes.append(r.font.size.pt)
                if r.font.bold: bold = True
            if h: paras.append(h)
        it['paras'] = paras; it['size'] = max(sizes) if sizes else None; it['bold'] = bold
# Slide 14: three equations were stored as images without LaTeX alt-text; retyped from the images.
FIX = {'e1.png': r'd\mathbf{F}=dQ\,(\mathbf{u}+\mathbf{u}_d)\times\mathbf{B}=\underbrace{dQ\,\mathbf{u}\times\mathbf{B}}_{\text{along rod}\,\to\,V_{emf}}+\underbrace{dQ\,\mathbf{u}_d\times\mathbf{B}}_{\text{across rod}}',
       'e2.png': r'dQ\,\mathbf{u}_d=dQ\,\frac{d\mathbf{l}}{dt}=I\,d\mathbf{l}\quad\Longrightarrow\quad d\mathbf{F}_m=I\,d\mathbf{l}\times\mathbf{B}',
       'e3.png': r'\mathbf{F}_m=I\,\boldsymbol{\ell}\times\mathbf{B}=-I\ell B\,\mathbf{a}_x,\qquad F_m u=I\ell Bu=I\,V_{emf}=I^2R'}
for ds in d['slides']:
    for it in ds['items']:
        if it['type'] == 'equation' and it.get('alt') in FIX: it['latex'] = FIX[it['alt']]; it['alt'] = 'Equation'
json.dump(d, open(outjson, 'w'), ensure_ascii=False, indent=1)
print('ok')
