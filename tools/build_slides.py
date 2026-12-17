"""Builds js/slides.js from the extracted deck plus curated structure and corrections."""
import os as _os
ROOT = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))

import json, re, copy
D = json.load(open(ROOT + '/data/deck.json'))
P = {p['n']: p for p in json.load(open(ROOT + '/data/parsed.json'))}
S = {s['n']: s for s in D['slides']}

def E(n, k=None):
    eqs = [it['latex'] for it in S[n]['items'] if it['type'] == 'equation']
    return eqs if k is None else eqs[k]
def FIG(n, k=0, caption=None):
    f = [it for it in S[n]['items'] if it['type'] == 'figure'][k]
    pf = [x for x in P[n]['figures'] if x['src'] == f['src']]
    cap = caption if caption is not None else (pf[0]['caption'] if pf and pf[0]['caption'] else None)
    return {'src': f['src'], 'alt': f['alt'] or cap or '', 'caption': cap}
def N(n): return S[n]['notes']
def T(n, startswith):
    for it in S[n]['items']:
        if it['type'] == 'text' and it['paras'][0].startswith(startswith): return it['paras']
    raise KeyError((n, startswith))
def T1(n, sw): return ' '.join(T(n, sw))

slides = []
def add(**kw):
    kw.setdefault('type', 'content'); slides.append(kw); return kw

def steps_of(n):
    return [{'text': ' '.join(st['text']), 'eqs': st['eqs']} for st in P[n]['steps']]

def stepped(n, section, figure=None, split=True, extra=None, **kw):
    """Content slide with numbered build steps; splits >=4 steps into two slides (one-third rule)."""
    p = P[n]; st = steps_of(n)
    base = dict(section=section, kicker=p.get('kicker'), title=kw.pop('title', p.get('title')), badge=p.get('badge'),
                figure=figure if figure is not None else (FIG(n) if p['figures'] else None), notes=N(n), src=[n])
    base.update(kw)
    if split and len(st) >= 4:
        h = (len(st) + 1) // 2
        a = add(**copy.deepcopy(base), steps=st[:h], part='1 of 2')
        bb = copy.deepcopy(base); bb['notes'] = '(continued) ' + N(n)
        b = add(**bb, steps=st[h:], part='2 of 2', stepStart=h)
        if extra: b.update(extra)
        return a, b
    s = add(**base, steps=st)
    if extra: s.update(extra)
    return s,

# ---------- 1. Title & join ----------
add(type='title', id='title', notes=N(1), src=[1],
    logos=[FIG(1, 1)['src'], FIG(1, 0)['src']],
    values=[{'en': 'Excellence', 'ar': 'التميز', 'icon': FIG(1, 2)['src']},
            {'en': 'Responsibility', 'ar': 'المسؤولية', 'icon': FIG(1, 3)['src']},
            {'en': 'Integrity', 'ar': 'النزاهة', 'icon': FIG(1, 4)['src']},
            {'en': 'Creativity & Innovation', 'ar': 'الإبداع والابتكار', 'icon': FIG(1, 5)['src']}],
    vision='جامعة متميزة ذات تأثير ومكانة عالمية',
    dept='Department of Electrical &amp; Computer Engineering', course='ECCE4023', name='Engineering Electromagnetics',
    term='Fall 2026', author='Joseph A. Jervase Yak, PhD, SMIEEE', chapter='Chapter 9 · Time-Varying Fields and Maxwell’s Equations')
add(type='join', id='join', kicker='BEFORE WE START', title='Join on your phone',
    notes='Ask students to scan the QR code now. Responses are anonymous. Wait until most of the class has joined, then continue.')

# ---------- 2. Overview ----------
add(id='overview', section='9', kicker='CHAPTER 9', title='From Static to Dynamic Fields', src=[2], notes=N(2),
    figure=FIG(2, 0), bullets=T(2, 'Chapters 4'),
    agenda=[['9.2', 'Faraday’s law'], ['9.3', 'Transformer and motional emf'], ['9.4', 'Displacement current'],
            ['9.5', 'Maxwell’s equations in final form'], ['9.6', 'Time-varying potentials (brief)'], ['9.7', 'Time-harmonic fields and phasors']],
    cards=[{'img': FIG(2, 1)['src'], 'head': ''}])
for n, part in ((3, '1 of 2'), (4, '2 of 2')):
    rows = []
    for k in range(3):
        lo = n * 3 - 8 + k  # 1..3, 4..6
        rows.append({'lo': f'LO {lo}', 'text': T1(n, ['Explain', 'Calculate the transformer', 'Calculate the motional', 'Calculate displacement', 'State', 'Convert'][lo - 1]),
                     'bloom': '2 · Understand' if lo == 1 else '3 · Apply'})
    add(type='outcomes', id=f'lo{n-2}', section='9', kicker='CHAPTER 9 · LEARNING OUTCOMES', title=f'Learning Outcomes ({part})', rows=rows, notes=N(n), src=[n])
add(type='grid', id='review', section='9', kicker='REVIEW · CHAPTERS 4–8', title='The Static Field Equations So Far', src=[5], notes=N(5),
    cards=[{'head': 'Gauss’s law', 'tag': 'Still true', 'eq': E(5, 0)}, {'head': 'No magnetic monopoles', 'tag': 'Still true', 'eq': E(5, 1)},
           {'head': 'Electrostatic field is conservative', 'tag': 'Changes in this chapter', 'warn': True, 'eq': E(5, 2)},
           {'head': 'Ampère’s circuit law', 'tag': 'Changes in this chapter', 'warn': True, 'eq': E(5, 3)}],
    callout=T1(5, 'In statics'))
add(id='intro', section='9.1', kicker='9.1 · INTRODUCTION', title='What Produces Time-Varying Fields?', src=[6], notes=N(6), figure=FIG(6),
    chain=[['Stationary charges', 'Electrostatic fields  E(x, y, z)'], ['Steady currents', 'Magnetostatic fields  H(x, y, z)'],
           ['Time-varying currents', 'Electromagnetic fields (waves)<br>E(x, y, z, <i>t</i>), H(x, y, z, <i>t</i>)']],
    callout=T1(6, 'Any pulsating'))

# ---------- 9.2 Faraday ----------
add(id='faraday-exp', section='9.2', kicker='9.2 · FARADAY’S LAW', title='Faraday’s Experiment (1831)', src=[7], notes=N(7), figure=FIG(7, 0, ''), wideFigure=True,
    cols=[['Moving in', 'The needle deflects: a current flows.'], ['Held still', 'No deflection: a static field induces nothing.'], ['Moving out', 'The needle deflects the other way.']],
    callout=T1(7, 'Only a changing'))
add(type='experiment', exp='faraday', section='9.2', kicker='EXPERIMENT · FARADAY’S LAW', title='Try it: move the magnet',
    notice='The needle moves only while the magnet moves. Faster motion, bigger deflection; reverse the motion, reverse the needle.',
    notes='Invite students to drag the magnet on their phones. Ask: what happens when you stop? Link the deflection to the rate of change of flux, not the flux itself.')
add(id='faraday-law', section='9.2', kicker='9.2 · FARADAY’S LAW', title='Faraday’s Law and Lenz’s Law', src=[8], notes=N(8), figure=FIG(8, 0, ''),
    eqs=[E(8, 0)], eqNote='Eq. (9.1), in volts', bullets=T(8, '<i>λ</i>'), callout=T1(8, 'Lenz’s law') + '<br><span class="soft">' + T1(8, 'Moving the magnet') + '</span>')
add(type='experiment', exp='lenz', section='9.2', kicker='EXPERIMENT · LENZ’S LAW', title='Try it: which way does the current flow?',
    notice='The induced field opposes the change in flux, not the flux itself: approaching and withdrawing give opposite currents.',
    notes='Switch between approach and withdraw. Point out that the flux is in the same direction in both cases; only the sign of dΨ/dt changes.')

# ---------- Polls ----------
def opts(n, labels):
    return [{'k': k, 'html': T1(n, l)} for k, l in zip('ABCD', labels)]
POLLS = []
def poll(qid, qn, an, lo, labels, correct, why=None, figure=None, eq=None, notes_q=None, notes_a=None, section=None):
    p = P[qn]
    q = dict(type='poll', id=qid, qid=qid, section=section, kicker=p['kicker'], label=f'Q{qid[1:]} / 7', lo=lo, src=[qn, an],
             prompt=' '.join(T(qn, [t for t in ['The flux', 'A loop', 'Two coils', 'In seawater', 'Which of the following', 'Which statement', 'If E'] if any(it['type']=='text' and it['paras'][0].startswith(t) for it in S[qn]['items'])][0])),
             options=opts(qn, labels), correct=correct,
             why=why if why is not None else ' '.join(T(an, [x['paras'][0] for x in S[an]['items'] if x['type']=='text'][-1][:12])),
             figure=figure, eq=eq, notes=notes_q or N(qn), notesReveal=notes_a or N(an))
    POLLS.append({'qid': qid, 'lo': lo, 'correct': correct})
    return add(**q)

poll('q1', 9, 10, 'LO 1', ['1 V', '−1 V', '0.4 V', '−0.4 V'], 'B', eq=E(9, 0), section='9.2')
add(type='experiment', exp='faradayCalc', section='9.2', kicker='EXPERIMENT · AFTER Q1', title='Faraday calculator', lockUntil='q1',
    notice='Differentiate first, then substitute: the emf follows the slope of Ψ(t), not its value.',
    notes='Change N and t. Show that V is zero where Ψ(t) has a turning point (t = 0.816 s).')

# ---------- 9.3 ----------
add(id='three-ways', section='9.3', kicker='9.3 · TRANSFORMER AND MOTIONAL EMF', title='Three Ways to Change the Flux', src=[11], notes=N(11),
    eqs=[E(11, 0)], eqNote=T1(11, 'Eq. (9.5)'),
    cards=[{'head': 'A · Stationary loop, time-varying B', 'tag': 'Transformer emf · 9.3A', 'eq': E(11, 1), 'img': FIG(11, 0)['src']},
           {'head': 'B · Moving loop, static B', 'tag': 'Motional emf · 9.3B', 'eq': E(11, 2), 'img': FIG(11, 1)['src']},
           {'head': 'C · Moving loop, time-varying B', 'tag': 'Both together · 9.3C', 'eq': E(11, 1) + r'+' + E(11, 2)}])
stepped(12, '9.3')
stepped(13, '9.3')
stepped(14, '9.3', callout=T1(14, 'F<i><sub>m</sub></i> points'))
add(type='experiment', exp='rod', section='9.3', kicker='EXPERIMENT · MOTIONAL EMF', title='Sliding-rod generator',
    notice='Push harder (bigger u) and the brake force grows too: the mechanical power F·u always equals the I²R heat in the resistor.',
    notes='Vary B, ℓ, u and R. Watch the energy-balance check stay green: that is energy conservation, and it is how a generator works.')
add(id='machines', section='9.3', kicker='9.3B · APPLICATION', title='Motional emf in Electrical Machines', src=[15], notes=N(15), figure=FIG(15, 0, 'Figure 9.4 — A direct-current machine: armature coil, brushes and two-bar commutator.'),
    bullets=[re.sub(r'\s*[\ue000-\uf8ff]', '', b) for b in T(15, 'How it works')[1:]], callout=T1(15, 'Generators, motors'))
add(type='experiment', exp='dcMachine', section='9.3', kicker='EXPERIMENT · DC MACHINE', title='What does the commutator do?',
    notice='Without the commutator the coil voltage is ac; with it the terminal voltage is unidirectional but pulsating, not constant.',
    notes='Toggle the commutator. Ask what would make the output smoother (more coils, more commutator segments).')
add(id='general', section='9.3', kicker='9.3C · GENERAL CASE', title='Moving Loop in a Time-Varying Field', src=[16], notes=N(16),
    eqs=[E(16, 0)], cards=[{'head': 'Shortcut that always works (9.4)', 'eq': E(16, 1)}], bullets=T(16, 'In the transformer term'))
poll('q2', 17, 18, 'LO 2–3', ['Motional emf only', 'Transformer emf only', 'Neither', 'A combination'], 'D', figure=FIG(17), section='9.3')

# Example 9.1
EX91 = T1(19, 'A conducting bar')
add(id='ex91', section='9.3', kicker=P[19]['kicker'], badge='EXAMPLE 9.1', problem=EX91, src=[19], notes=N(19), figure=FIG(19),
    eqs=[E(19, 0)], bullets=T(19, 'Plan')[1:], bulletsHead='Plan', callout=T1(19, 'The rails'))
stepped(20, '9.3', problem=EX91, subtitle=T1(20, 'Solution (1 of 3)'))
s21 = stepped(21, '9.3', problem=EX91, subtitle=T1(21, 'Solution (2 of 3)'), split=False)[0]
# --- correction: slide 21 simplified sign ---
s21['steps'][2]['eqs'][1] = s21['steps'][2]['eqs'][1].replace('=-480', '=480')
assert '=480' in s21['steps'][2]['eqs'][1]
s21['notes'] = s21['notes'].replace('The printed simplified sign needs review before recording.',
    'Applying the identity, the bracket simplifies to plus four hundred and eighty times sine of one million t minus y over two, times sine of y over two, in volts. (Corrected: the original slide showed a minus sign.)')
s21['corrected'] = 'Sign corrected: +480 (original slide showed −480).'
stepped(22, '9.3', problem=EX91, subtitle=T1(22, 'Solution (3 of 3)'))
add(type='experiment', exp='threeWays', section='9.3', kicker='EXPERIMENT · EXAMPLE 9.1', title='Transformer, motional, or both?',
    notice='In case (c) the two 240 V transformer terms nearly cancel near y = 0, and the 4.8 mV motional term rides on top.',
    notes='Switch between cases (a), (b), (c). Ask students to predict the waveform before you switch.')

# Exercise 1
add(type='exercise', id='ex1', section='9.3', kicker=P[23]['kicker'], badge='EXERCISE 1', src=[23, 24], notes=N(23), timer=180,
    problem=T1(23, 'In Fig. 9.5'), figure=FIG(23), bullets=T(23, 'Your turn')[1:], bulletsHead='Your turn',
    callout=T1(23, 'Work it in pairs'),
    numeric=[{'id': 'a', 'label': '(a) Induced emf', 'unit': 'V', 'answer': 0.4},
             {'id': 'b', 'label': '(b) Current', 'unit': 'mA', 'answer': 20},
             {'id': 'c', 'label': '(c) Force magnitude', 'unit': 'mN', 'answer': 1},
             {'id': 'd', 'label': '(d) Power in R', 'unit': 'mW', 'answer': 8}])
for s in stepped(24, '9.3', kicker=P[24]['kicker'], subtitle='Solution', extra={'callout': T1(24, 'Check')}):
    s['solutionOf'] = 'ex1'

# Example 9.2
EX92 = T1(25, 'The loop of Fig')
add(id='ex92', section='9.3', kicker=P[25]['kicker'], badge='EXAMPLE 9.2', problem=EX92, src=[25], notes=N(25), figure=FIG(25),
    bullets=T(25, 'Plan')[1:], bulletsHead='Plan', callout=T1(25, 'From the figure'))
stepped(26, '9.3', problem=EX92, subtitle='Solution')
add(type='experiment', exp='rotLoop', section='9.3', kicker='EXPERIMENT · ROTATING LOOP', title='Rotating loop: static or time-varying B',
    notice='With static B the emf is purely motional; make B vary as sin ωt and a transformer term appears as well (Q2).',
    notes='Start with static B and check the readouts against Example 9.2. Then switch B to time-varying.')

# Exercise 2
add(type='exercise', id='ex2', section='9.3', kicker=P[27]['kicker'], badge='EXERCISE 2', src=[27], notes=N(27), timer=120,
    problem=T1(27, 'A magnetic core'), figure=FIG(27),
    numeric=[{'id': 'a', 'label': 'Secondary emf V₂', 'unit': 'V', 'answer': 72}])
for s in stepped(27, '9.3', kicker=P[27]['kicker'], subtitle='Solution', extra={'callout': T1(27, 'The transformer equation')}):
    s['solutionOf'] = 'ex2'
add(type='experiment', exp='transformer', section='9.3', kicker='EXPERIMENT · TRANSFORMER', title='What sets V₂?',
    notice='Change the core area or the frequency: the flux changes, but V₂/V₁ stays N₂/N₁.',
    notes='Vary area and frequency first, then the turns. Only the turns ratio matters for the ideal transformer.')

poll('q3', 28, 29, 'LO 1', ['An emf is induced in both', 'An emf is induced only', 'Equal Joule', 'Joule heating occurs in neither'], 'A', figure=FIG(28), section='9.3')
add(type='experiment', exp='splitCoil', section='9.3', kicker='EXPERIMENT · AFTER Q3', title='Open the gap', lockUntil='q3',
    notice='Opening the coil leaves the emf unchanged; it removes the current, and with it the I²R heating.',
    notes='Toggle the gap. The voltage appears across the gap, just like an unconnected battery.')
add(type='grid', id='apps', section='9.3', kicker='9.3 · APPLICATIONS', title='Where Induced emf Is Used', src=[30], notes=N(30),
    cards=[{'head': 'Generators', 'img': FIG(30, 0)['src'], 'html': T1(30, 'Motional emf:')},
           {'head': 'Transformers', 'img': FIG(30, 1)['src'], 'html': T1(30, 'Transformer emf:')},
           {'head': 'Wireless charging', 'img': FIG(30, 2)['src'], 'html': T1(30, 'An ac current')}])

# ---------- 9.4 ----------
stepped(31, '9.4', split=False)
s32 = stepped(32, '9.4', split=False)[0]
s32['cards'] = [{'head': 'Displacement current density', 'eq': E(32, 3)}, {'head': 'Displacement current', 'eq': E(32, 4)}]
for st in s32['steps']: st['text'] = st['text'].replace(' Displacement current', '')
s32['steps'][2]['text'] = 'Maxwell’s equation (Ampère–Maxwell)'
s32['callout'] = 'Without J<sub>d</sub> there would be no electromagnetic waves: no radio, TV or Wi-Fi. At low frequencies J<sub>d</sub> is negligible; at radio frequencies it is comparable to J.'
s33 = stepped(33, '9.4', split=False, problem=T1(33, 'A parallel-plate'))[0]
add(type='experiment', exp='capacitor', section='9.4', kicker='EXPERIMENT · DISPLACEMENT CURRENT', title='Current through a capacitor',
    notice='No charge crosses the gap, yet the displacement current between the plates exactly equals the conduction current in the wires.',
    notes='Default values reproduce Example 9.4. Raise ω and watch both currents grow together.')
q4 = poll('q4', 34, 35, 'LO 4', ['0.011', '1.0', '88.8', '8.9'], 'C', section='9.4',
          notes_q=N(34).replace('Use the graph as a rough check, then calculate', 'Estimate the order of magnitude first, then calculate'))
add(type='experiment', exp='lossTangent', section='9.4', kicker='EXPERIMENT · AFTER Q4', title='Conductor or dielectric?', lockUntil='q4',
    notice='The same material can be a conductor at low frequency and a dielectric at high frequency; σ/ωε = 1 marks the crossover.',
    notes='This supplies the graph referred to in Q4. Seawater crosses over near 0.9 GHz. Compare copper, soil and glass.')

# ---------- 9.5 ----------
add(type='maxwell', id='maxwell', section='9.5', kicker='9.5 · MAXWELL’S EQUATIONS', title='Maxwell’s Equations in Final Form', src=[36], notes=N(36),
    rows=[{'law': 'Gauss’s law', 'icon': FIG(36, 0)['src'], 'point': E(36, 1), 'integral': E(36, 0)},
          {'law': 'No isolated magnetic charge', 'icon': FIG(36, 1)['src'], 'point': E(36, 3), 'integral': E(36, 2)},
          {'law': 'Faraday’s law', 'icon': FIG(36, 2)['src'], 'point': E(36, 5), 'integral': E(36, 4), 'hl': True},
          {'law': 'Ampère’s circuit law', 'icon': FIG(36, 3)['src'], 'point': E(36, 6), 'integral': E(36, 7), 'hl': True}],
    callout='Highlighted rows are the two curl equations that changed. Table 9.1.')
add(id='coupling', section='9.5', kicker='9.5 · MAXWELL’S EQUATIONS', title='Why the Two New Terms Matter', src=[37], notes=N(37),
    loop={'left': E(37, 0), 'right': E(37, 1), 'top': 'Changing B ⟶ Faraday', 'bottom': 'Ampère–Maxwell ⟵ Changing E'},
    callout=T1(37, 'Each field'))
add(type='experiment', exp='emWave', section='9.5', kicker='EXPERIMENT · ELECTROMAGNETIC WAVE', title='Remove a term and the wave dies',
    notice='Each curl equation needs its time-derivative term: delete either one and the fields can no longer regenerate each other.',
    notes='Toggle each term off in turn. This previews Chapter 10.')
stepped(38, '9.5', split=False)
add(type='bc', id='bc', section='9.5', kicker='9.5 · MAXWELL’S EQUATIONS', title='Boundary Conditions for Time-Varying Fields', src=[39], notes=N(39),
    general=[[e for e in E(39) if e.startswith(k)][0] for k in ('E_{1t}', 'H_{1t}', 'D_{1n}', 'B_{1n}')], conductor=[e for e in E(39) if 'inside' in e or 'surface' in e], dielectric=T1(39, 'Eqs. (9.31)'))
poll('q5', 40, 41, 'LO 5', ['∇·D', '∇·E', '∮<sub>S</sub>', '∮<sub>L</sub>'], 'B', section='9.5')
EX3 = T1(42, 'In free space')
add(type='exercise', id='ex3', section='9.5', kicker=P[42]['kicker'], badge='EXERCISE 3', src=[42], notes=N(42), timer=180,
    problem=EX3, figure=FIG(42), bullets=['Differentiate E for J<sub>d</sub>.', 'Use Faraday to find H.', 'Use Ampère–Maxwell (J = 0) to fix ω.'], bulletsHead='Your turn',
    numeric=[{'id': 'a', 'label': '(b) Amplitude of H', 'unit': 'mA/m', 'answer': 53.1},
             {'id': 'b', 'label': '(c) Angular frequency ω', 'unit': '×10¹⁰ rad/s', 'answer': 1.5}])
for s in stepped(42, '9.5', subtitle='Solution', problem=EX3): s['solutionOf'] = 'ex3'

# ---------- 9.6 ----------
s43 = stepped(43, '9.6', split=True)
s43[0]['steps'][0]['text'] = '∇·B = 0 still holds, so B is still the curl of A'
s43[1]['steps'][0]['text'] = 'Lorenz condition couples V and A'
s43[1]['callout'] = '<b>Why “retarded”?</b> The potential at distance <i>R</i> reflects the source at the earlier time <i>t</i> − <i>R</i>/<i>u</i>. Effects travel at <i>u</i> = 1/√(με); in free space <i>u</i> = <i>c</i>.<br><span class="soft">Enrichment (†). With the Lorenz condition, <i>V</i> and A satisfy wave equations (Chapter 10).</span>'
add(type='experiment', exp='retarded', section='9.6', kicker='EXPERIMENT · RETARDED POTENTIAL', title='News travels at speed u',
    notice='The observer responds R/u later than the source: move it further away, or slow the medium, and the delay grows.',
    notes='Enrichment only. Use it to motivate the wave equations of Chapter 10.')

# ---------- 9.7 ----------
stepped(44, '9.7', split=False)
add(id='inst-phasor', section='9.7', kicker='9.7 · TIME-HARMONIC FIELDS', title='Instantaneous Form and Phasor Form', src=[45], notes=N(45), figure=FIG(45, 0, ''), wideFigure=True,
    cards=[{'head': 'Phasor ⟶ time  (9.67)', 'eq': [e for e in E(45) if 'mathrm{Re}' in e][0]}, {'head': 'Time derivative  (9.71)', 'eq': [e for e in E(45) if e.startswith('\\frac{\\partial')][0]}, {'head': 'Time integral  (9.72)', 'eq': [e for e in E(45) if e.startswith('\\int')][0]}])
add(type='experiment', exp='phasor', section='9.7', kicker='EXPERIMENT · PHASORS', title='Rotating phasor',
    notice='Multiplying by jω rotates the phasor by +90° and scales it by ω: that is exactly what d/dt does to a sinusoid.',
    notes='Press × jω and compare with the derivative of the waveform. Then ÷ jω for the integral.')
add(type='maxwell', id='maxwell-phasor', section='9.7', kicker='9.7 · TIME-HARMONIC FIELDS', title='Maxwell’s Equations in Phasor Form', src=[46], notes=N(46),
    rows=[{'law': 'Gauss’s law', 'icon': FIG(46, 0)['src'], 'point': E(46, 1), 'integral': E(46, 0)},
          {'law': 'No isolated magnetic charge', 'icon': FIG(46, 1)['src'], 'point': E(46, 3), 'integral': E(46, 2)},
          {'law': 'Faraday’s law', 'icon': FIG(46, 2)['src'], 'point': E(46, 5), 'integral': E(46, 4)},
          {'law': 'Ampère’s circuit law', 'icon': FIG(46, 3)['src'], 'point': E(46, 7), 'integral': E(46, 6)}],
    side='∂/∂<i>t</i> ⟶ <i>jω</i><br><span class="soft">The factor <i>e</i><sup>jωt</sup> is common to every term, so it cancels. Time factor <i>e</i><sup>jωt</sup> assumed (Table 9.2).</span>',
    callout=T1(46, 'The equations become'))
stepped(47, '9.7', split=False, problem=T1(47, 'Given A'))
# Example 9.7: rebuild steps cleanly (parser mixed the right-hand column)
EX97 = T1(48, 'In free space E')
e48 = E(48)
add(id='ex97a', section='9.7', kicker=P[48]['kicker'], badge='EXAMPLE 9.7', problem=EX97, src=[48], notes=N(48), part='1 of 2',
    steps=[{'text': 'Phasors (ω = 10⁶)', 'eqs': [e48[0]]}, {'text': 'Divergence equations are satisfied', 'eqs': [e48[1]]},
           {'text': 'Ampère:  ∇×H<sub>s</sub> = jωε<sub>o</sub> E<sub>s</sub>', 'eqs': [e48[2]]}])
add(id='ex97b', section='9.7', kicker=P[48]['kicker'], badge='EXAMPLE 9.7', problem=EX97, src=[48], notes='(continued) ' + N(48), part='2 of 2', stepStart=3,
    steps=[{'text': 'Faraday:  ∇×E<sub>s</sub> = −jωμ<sub>o</sub> H<sub>s</sub>', 'eqs': [e48[3]]},
           {'text': 'Multiply the two results, and divide them', 'eqs': [e48[4], e48[5]]},
           {'text': 'Result (same sign for both, since <i>H</i><sub>o</sub>β &gt; 0)', 'eqs': [e48[6], e48[7]]}])
stepped(49, '9.7', problem=T1(49, 'In a medium'))
poll('q6', 50, 51, 'LO 6', ['It is a complex', 'It may be', 'A phasor', 'It is a time'], 'D', section='9.7')
# --- correction: Q7 justification ---
Q7_WHY = ('A cannot be a physical field: <i>j</i> inside the cosine makes it complex. With our convention, '
          'E = Re(E<sub>s</sub><i>e</i><sup>jωt</sup>) = 10 cos(ωt + 4x) a<sub>y</sub> (B). D is the same field read with a sine reference. '
          'C applies the <i>e</i><sup>−jωt</sup> convention to a phasor written for <i>e</i><sup>+jωt</sup>, giving 10 cos(ωt − 4x) a<sub>y</sub>: '
          'the wave travels the opposite way. Pick one convention and keep it.')
Q7_NOTES_A = ('The answer is A. A complex phase inside the cosine cannot be a real physical field. With our established convention, '
              'the instantaneous field is the real part of E sub s times e to the j omega t, which is ten cosine of omega t plus four x along y: option B, '
              'a wave travelling in the negative x direction. Option D reads the same phasor with a sine reference: the time phase differs, but it is a legitimate convention. '
              'Option C is the trap. It applies the e to the minus j omega t convention to a phasor written for e to the plus j omega t. '
              'The result is ten cosine of omega t minus four x, a wave travelling in the positive x direction: a different physical field. '
              'The lesson is to choose one convention and use it consistently. A is the only option that is not a real field at all.')
poll('q7', 52, 53, 'LO 6', ['10 cos', 'Re(E<sub>s</sub> <i>e</i><sup>jωt', 'Re(E<sub>s</sub> <i>e</i><sup>−jωt', 'Im'], 'A', why=Q7_WHY, section='9.7',
     notes_q=N(52).replace('The question\'s wording is ambiguous, so we will distinguish the intended answer from the convention issue on the next slide.',
                           'Only one option fails to be a real field at all.'),
     notes_a=Q7_NOTES_A)
add(type='experiment', exp='phasorConv', section='9.7', kicker='EXPERIMENT · AFTER Q7', title='Same phasor, different conventions', lockUntil='q7',
    notice='Re(E<sub>s</sub><i>e</i><sup>jωt</sup>) travels towards −x; applying <i>e</i><sup>−jωt</sup> to the same phasor sends the wave towards +x.',
    notes='Switch between the four representations of Q7 and watch the direction of travel.')

# ---------- wrap-up ----------
add(type='takeaways', id='takeaways', section='end', kicker='CHAPTER 9', title='Chapter 9 — Key Takeaways', src=[54], notes=N(54),
    bullets=T(54, 'Faraday: '), icons=[[FIG(54, 0)['src'], 'Gauss'], [FIG(54, 1)['src'], 'No monopoles'], [FIG(54, 2)['src'], 'Faraday'], [FIG(54, 3)['src'], 'Ampère–Maxwell']],
    callout=T1(54, 'Next: Chapter 10'))
add(type='summary', id='summary', section='end', kicker='CONCEPT CHECKS & REVIEW QUESTIONS', title='Answer Key and Class Results', src=[55],
    notes=N(55).replace('remember the distinction between the intended answer on the slide and a consistent phasor convention, as explained in the preceding discussion',
                        'remember why option C reverses the direction of travel: keep one phasor convention throughout'),
    los={'LO 1': 'Faraday & Lenz', 'LO 2': 'Transformer emf', 'LO 3': 'Motional emf', 'LO 4': 'Displacement current', 'LO 5': 'Maxwell’s equations', 'LO 6': 'Phasors'})

for sl in slides:
    if sl['type'] == 'maxwell':
        for r in sl['rows']:
            a, b = r['point'], r['integral']
            if '\\oint' in a and '\\nabla' in b: r['point'], r['integral'] = b, a
            assert '\\nabla' in r['point'] and '\\oint' in r['integral'], r
# ids and section numbering
used = set()
for i, s in enumerate(slides):
    if 'id' not in s or s['id'] in used:
        base = s.get('id') or (s.get('exp') and 'exp-' + s['exp']) or f"s{(s.get('src') or [i])[0]}"
        k = base; j = 2
        while k in used: k = f'{base}-{j}'; j += 1
        s['id'] = k
    used.add(s['id'])
    if s.get('figure') and s['figure'].get('caption') is None: s['figure']['caption'] = ''

out = {'meta': {'course': 'ECCE4023', 'title': 'Engineering Electromagnetics', 'chapter': 'Chapter 9',
                'footer': 'ECCE4023 · Engineering Electromagnetics · Chapter 9'},
       'polls': POLLS, 'slides': slides}
open(ROOT + '/js/slides.js', 'w').write('// Generated from ECCE4023_Chapter_9_FL96.pptx — edit content here.\nwindow.DECK = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
from collections import Counter
print(len(slides), 'slides', Counter(s['type'] for s in slides))
