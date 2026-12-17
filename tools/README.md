# Regenerating slides.js from the PowerPoint

Only needed if you change the .pptx. Requires Python 3 with `python-pptx`, and Node with `katex` for the LaTeX check.

```bash
python3 tools/extract.py  path/to/deck.pptx .            # images → assets/img, raw text/equations → data/deck.raw.json
python3 tools/extract2.py path/to/deck.pptx data/deck.raw.json data/deck.json   # adds super/subscripts
python3 tools/parse.py                                   # finds numbered steps, figures, captions → data/parsed.json
python3 tools/build_slides.py                            # curated structure + corrections → js/slides.js
```
`build_slides.py` is where the slide order, the polls, the experiments and the corrections (slide 21, Q7, Q4 note) are defined.
The three slide-14 equations that had no LaTeX alt-text are retyped inside `extract2.py`.
