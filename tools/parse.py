import os as _os
ROOT = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
import json, re
d = json.load(open(ROOT + '/data/deck.json'))
def body(s): return [it for it in s['items'] if not (it['box'] and it['box'][1] > 0.92 and it['type']=='text')]
def parse(s):
    items = body(s); out = {'n': s['n'], 'notes': s['notes']}
    used = set()
    for i,it in enumerate(items):
        b = it['box']
        if it['type']=='text' and b[1] < 0.085 and (it['size'] or 12) <= 12.5: out['kicker']=it['paras'][0]; used.add(i)
        elif it['type']=='text' and b[1] < 0.2 and (it['size'] or 0) >= 20 and 'title' not in out and 'badge' not in out:
            if re.match(r'^(EXAMPLE|EXERCISE) ', it['paras'][0]): out['badge']=it['paras'][0]
            else: out['title']=' '.join(it['paras'])
            used.add(i)
    # figures + captions
    figs=[]
    for i,it in enumerate(items):
        if it['type']!='figure': continue
        fb=it['box']; cap=None
        for j,t in enumerate(items):
            if j in used or t['type']!='text': continue
            tb=t['box']
            if abs(tb[1]-(fb[1]+fb[3]))<0.035 and abs(tb[0]-fb[0])<0.05 and t['paras'][0].startswith(('Fig','Displ','E and','Fara','A rot')): cap=' '.join(t['paras']); used.add(j)
        figs.append({'src':it['src'],'alt':it['alt'],'caption':cap,'box':fb}); used.add(i)
    out['figures']=figs
    # steps
    marks=[(i,it) for i,it in enumerate(items) if i not in used and it['type']=='text' and re.fullmatch(r'\d',it['paras'][0])]
    marks.sort(key=lambda m:m[1]['box'][1])
    steps=[]
    for k,(i,m) in enumerate(marks):
        y0=m['box'][1]-0.02; y1=marks[k+1][1]['box'][1]-0.02 if k+1<len(marks) else 0.93
        x0=m['box'][0]
        st={'label':m['paras'][0],'text':[], 'eqs':[]}; used.add(i)
        inband=[(j,t) for j,t in enumerate(items) if j not in used and t['box'][1]>=y0 and t['box'][1]<y1 and t['box'][0]>=x0-0.01 and t['box'][0]<x0+0.6]
        inband.sort(key=lambda jt:(round(jt[1]['box'][1],2),jt[1]['box'][0]))
        for j,t in inband:
            if t['type']=='text': st['text'].append(' '.join(t['paras']))
            elif t['type']=='equation': st['eqs'].append(t['latex'])
            used.add(j)
        steps.append(st)
    out['steps']=steps
    rest=[it for i,it in enumerate(items) if i not in used]
    rest.sort(key=lambda t:(round(t['box'][1],2),t['box'][0]))
    out['rest']=[('T',' | '.join(t['paras'])) if t['type']=='text' else ('E',t['latex']) for t in rest]
    return out
P=[parse(s) for s in d['slides']]
json.dump(P,open(ROOT + '/data/parsed.json','w'),ensure_ascii=False,indent=1)
if __name__ == '__main__':
    import sys
    for p in P:
        if str(p['n']) in sys.argv[1:] or 'all' in sys.argv:
            print('=====',p['n'],p.get('kicker'),'|',p.get('title') or p.get('badge'))
            for f in p['figures']: print('  FIG',f['src'][-14:],'|',f['caption'])
            for st in p['steps']: print('  STEP',st['label'],st['text'],len(st['eqs']),'eq')
            for r in p['rest']: print('  ',r[0],r[1][:110])
