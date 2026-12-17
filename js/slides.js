// Generated from ECCE4023_Chapter_9_FL96.pptx — edit content here.
window.DECK = {
 "meta": {
  "course": "ECCE4023",
  "title": "Engineering Electromagnetics",
  "chapter": "Chapter 9",
  "footer": "ECCE4023 · Engineering Electromagnetics · Chapter 9"
 },
 "polls": [
  {
   "qid": "q1",
   "lo": "LO 1",
   "correct": "B"
  },
  {
   "qid": "q2",
   "lo": "LO 2–3",
   "correct": "D"
  },
  {
   "qid": "q3",
   "lo": "LO 1",
   "correct": "A"
  },
  {
   "qid": "q4",
   "lo": "LO 4",
   "correct": "C"
  },
  {
   "qid": "q5",
   "lo": "LO 5",
   "correct": "B"
  },
  {
   "qid": "q6",
   "lo": "LO 6",
   "correct": "D"
  },
  {
   "qid": "q7",
   "lo": "LO 6",
   "correct": "A"
  }
 ],
 "slides": [
  {
   "type": "title",
   "id": "title",
   "notes": "Welcome to Engineering Electromagnetics. In Chapter Nine, we will bring together the electric and magnetic fields you have studied separately. Our goal is to understand what happens when these fields change with time, and why this matters in engineering. Keep a notebook and calculator nearby. Whenever a practice question appears, pause the recording, try it independently, and then compare your reasoning with the explanation. Let us begin with the scope of the chapter.",
   "src": [
    1
   ],
   "logos": [
    "assets/img/22fb725f98.png",
    "assets/img/a2d2227e6c.png"
   ],
   "values": [
    {
     "en": "Excellence",
     "ar": "التميز",
     "icon": "assets/img/5814f86d1d.png"
    },
    {
     "en": "Responsibility",
     "ar": "المسؤولية",
     "icon": "assets/img/18b1c4e469.png"
    },
    {
     "en": "Integrity",
     "ar": "النزاهة",
     "icon": "assets/img/58fa992752.png"
    },
    {
     "en": "Creativity & Innovation",
     "ar": "الإبداع والابتكار",
     "icon": "assets/img/abe19b6549.png"
    }
   ],
   "vision": "جامعة متميزة ذات تأثير ومكانة عالمية",
   "dept": "Department of Electrical &amp; Computer Engineering",
   "course": "ECCE4023",
   "name": "Engineering Electromagnetics",
   "term": "Fall 2026",
   "author": "Joseph A. Jervase Yak, PhD, SMIEEE",
   "chapter": "Chapter 9 · Time-Varying Fields and Maxwell’s Equations"
  },
  {
   "type": "join",
   "id": "join",
   "kicker": "BEFORE WE START",
   "title": "Join on your phone",
   "notes": "Ask students to scan the QR code now. Responses are anonymous. Wait until most of the class has joined, then continue."
  },
  {
   "id": "overview",
   "section": "9",
   "kicker": "CHAPTER 9",
   "title": "From Static to Dynamic Fields",
   "src": [
    2
   ],
   "notes": "Look at the two waveforms in the illustration. They represent the electric field, E, and the magnetic field intensity, H, travelling together. Earlier chapters considered static electric and magnetic fields separately. Now the two fields become coupled. A changing magnetic flux density produces a circulating electric field, and a changing electric flux density contributes to the curl of the magnetic field intensity. We will develop these ideas through Faraday's law and Maxwell's displacement current, then assemble the four Maxwell equations. Finally, we will introduce potentials briefly and learn how phasors simplify sinusoidal field problems.",
   "figure": {
    "src": "assets/img/4744ff7a34.png",
    "alt": "Electric and magnetic fields of an electromagnetic wave",
    "caption": "E and H travelling together as a wave"
   },
   "bullets": [
    "Chapters 4–8: static fields, where E and H are independent.",
    "Now the fields change with time: a changing B makes E, and a changing E makes H.",
    "Two new ideas: induced emf (Faraday) and displacement current (Maxwell)."
   ],
   "agenda": [
    [
     "9.2",
     "Faraday’s law"
    ],
    [
     "9.3",
     "Transformer and motional emf"
    ],
    [
     "9.4",
     "Displacement current"
    ],
    [
     "9.5",
     "Maxwell’s equations in final form"
    ],
    [
     "9.6",
     "Time-varying potentials (brief)"
    ],
    [
     "9.7",
     "Time-harmonic fields and phasors"
    ]
   ],
   "cards": [
    {
     "img": "assets/img/8c65329fa3.png",
     "head": ""
    }
   ],
   "type": "content"
  },
  {
   "type": "outcomes",
   "id": "lo1",
   "section": "9",
   "kicker": "CHAPTER 9 · LEARNING OUTCOMES",
   "title": "Learning Outcomes (1 of 2)",
   "rows": [
    {
     "lo": "LO 1",
     "text": "Explain Faraday’s law and use Lenz’s law to find the polarity of an induced emf.",
     "bloom": "2 · Understand"
    },
    {
     "lo": "LO 2",
     "text": "Calculate the transformer emf induced in a stationary loop by a time-varying B.",
     "bloom": "3 · Apply"
    },
    {
     "lo": "LO 3",
     "text": "Calculate the motional emf induced in a conductor moving through a magnetic field.",
     "bloom": "3 · Apply"
    }
   ],
   "notes": "The first three learning outcomes concern electromagnetic induction. First, you should be able to explain why a changing magnetic flux produces an electromotive force, or E M F, and determine its polarity using Lenz's law. Next, you should calculate the voltage induced when a loop remains stationary but the magnetic field changes. Then you should calculate the voltage produced by motion through a magnetic field. Notice the distinction between understanding a physical principle and applying it to a numerical problem. As you study, ask yourself whether you can explain the mechanism before selecting an equation.",
   "src": [
    3
   ]
  },
  {
   "type": "outcomes",
   "id": "lo2",
   "section": "9",
   "kicker": "CHAPTER 9 · LEARNING OUTCOMES",
   "title": "Learning Outcomes (2 of 2)",
   "rows": [
    {
     "lo": "LO 4",
     "text": "Calculate displacement current and compare it with conduction current.",
     "bloom": "3 · Apply"
    },
    {
     "lo": "LO 5",
     "text": "State Maxwell’s equations in point and integral form and check whether a field satisfies them.",
     "bloom": "3 · Apply"
    },
    {
     "lo": "LO 6",
     "text": "Convert time-harmonic fields between instantaneous and phasor forms and use Maxwell’s equations in phasor form.",
     "bloom": "3 · Apply"
    }
   ],
   "notes": "The remaining outcomes extend these ideas to the complete electromagnetic system. You will compare conduction and displacement currents, and use the four Maxwell equations in both differential and integral form. You will also learn to test whether proposed electric and magnetic fields satisfy those equations. Finally, you should be able to convert sinusoidal fields into phasors and back again. These are skills to practise, not simply formulas to memorise. At the end of the chapter, return to these six outcomes and identify any that need further practice.",
   "src": [
    4
   ]
  },
  {
   "type": "grid",
   "id": "review",
   "section": "9",
   "kicker": "REVIEW · CHAPTERS 4–8",
   "title": "The Static Field Equations So Far",
   "src": [
    5
   ],
   "notes": "Recall the four equations from our study of static fields. The first says that the divergence of D equals rho sub v, the volume charge density. The second says that the divergence of B equals zero: magnetic flux has no isolated sources or sinks. Both remain valid when fields vary with time. The third says that the curl of E is zero in electrostatics. The fourth says that the curl of H equals J in magnetostatics. It is these last two equations that must change. Keep the distinction clear: divergence describes net outward flux, whereas curl describes local circulation.",
   "cards": [
    {
     "head": "Gauss’s law",
     "tag": "Still true",
     "eq": "\\nabla\\cdot\\mathbf{D}=\\rho_v"
    },
    {
     "head": "No magnetic monopoles",
     "tag": "Still true",
     "eq": "\\nabla\\cdot\\mathbf{B}=0"
    },
    {
     "head": "Electrostatic field is conservative",
     "tag": "Changes in this chapter",
     "warn": true,
     "eq": "\\nabla\\times\\mathbf{E}=0"
    },
    {
     "head": "Ampère’s circuit law",
     "tag": "Changes in this chapter",
     "warn": true,
     "eq": "\\nabla\\times\\mathbf{H}=\\mathbf{J}"
    }
   ],
   "callout": "In statics, E and H are uncoupled (independent of each other). This chapter modifies the two curl equations, making the E and H fields interdependent (coupled) under time-varying conditions."
  },
  {
   "id": "intro",
   "section": "9.1",
   "kicker": "9.1 · INTRODUCTION",
   "title": "What Produces Time-Varying Fields?",
   "src": [
    6
   ],
   "notes": "Start with stationary charges, which produce electrostatic fields. Steady currents produce magnetostatic fields, provided the source distributions are time independent. Now examine the three current waveforms: sinusoidal, rectangular and triangular. Each changes with time, so its associated fields may also change with time. Under suitable source and geometry conditions, these fields radiate electromagnetic energy. Rapid transitions in digital circuits contain high frequency components and can cause unwanted electromagnetic emissions. This is one reason circuit designers pay attention to layout and shielding. We will now investigate how a changing magnetic flux creates an electric effect.",
   "figure": {
    "src": "assets/img/3d05749358.png",
    "alt": "Figure 9.1 — Time-varying currents: (a) sinusoidal, (b) rectangular, (c) triangular.",
    "caption": "Figure 9.1 — Time-varying currents: (a) sinusoidal, (b) rectangular, (c) triangular."
   },
   "chain": [
    [
     "Stationary charges",
     "Electrostatic fields  E(x, y, z)"
    ],
    [
     "Steady currents",
     "Magnetostatic fields  H(x, y, z)"
    ],
    [
     "Time-varying currents",
     "Electromagnetic fields (waves)<br>E(x, y, z, <i>t</i>), H(x, y, z, <i>t</i>)"
    ]
   ],
   "callout": "Any pulsating current radiates. Rectangular currents like Fig. 9.1(b) are what cause radiated emission from digital logic boards.",
   "type": "content"
  },
  {
   "id": "faraday-exp",
   "section": "9.2",
   "kicker": "9.2 · FARADAY’S LAW",
   "title": "Faraday’s Experiment (1831)",
   "src": [
    7
   ],
   "notes": "Imagine performing the experiment illustrated here. In the first picture, move the north pole of a magnet towards the coil. The galvanometer deflects because a current flows. In the middle picture, hold the magnet still. Once the transient has ended, the needle returns to zero even though the magnetic field remains present. In the third picture, withdraw the magnet. The needle deflects in the opposite direction. What changed? It was the magnetic flux through the coil, not merely the presence of a magnetic field. Faraday's law gives us a quantitative description of this observation.",
   "figure": {
    "src": "assets/img/8614207979.png",
    "alt": "Bar magnet moving into, held at rest near, and moving out of a coil connected to a galvanometer",
    "caption": ""
   },
   "wideFigure": true,
   "cols": [
    [
     "Moving in",
     "The needle deflects: a current flows."
    ],
    [
     "Held still",
     "No deflection: a static field induces nothing."
    ],
    [
     "Moving out",
     "The needle deflects the other way."
    ]
   ],
   "callout": "Only a changing magnetic flux induces a voltage (an emf) and hence current in a closed circuit.",
   "type": "content"
  },
  {
   "type": "experiment",
   "exp": "faraday",
   "section": "9.2",
   "kicker": "EXPERIMENT · FARADAY’S LAW",
   "title": "Try it: move the magnet",
   "notice": "The needle moves only while the magnet moves. Faster motion, bigger deflection; reverse the motion, reverse the needle.",
   "notes": "Invite students to drag the magnet on their phones. Ask: what happens when you stop? Link the deflection to the rate of change of flux, not the flux itself.",
   "id": "exp-faraday"
  },
  {
   "id": "faraday-law",
   "section": "9.2",
   "kicker": "9.2 · FARADAY’S LAW",
   "title": "Faraday’s Law and Lenz’s Law",
   "src": [
    8
   ],
   "notes": "The induced E M F equals minus the time derivative of lambda, the flux linkage. When all N turns link the same flux, lambda equals N times psi, and the voltage equals minus N times the time derivative of psi. Flux is measured in webers, and its rate of change produces volts. The minus sign expresses Lenz's law. Read the diagram in three steps. In panel one, the magnet is far away, and only three of its flux lines pass through the loop. In panel two, the magnet has moved closer. The lines spread out from the north pole, so the closer the magnet, the more of them pass through the loop: now seven. The flux psi through the loop is increasing. The loop responds with an induced current. Its own magnetic field, the gold arrow, points back toward the magnet, against the increase. Panel three shows the loop as seen from the magnet: the current circulates counter-clockwise, and its field points out of the page, toward the magnet. The loop behaves like a magnet with its north face toward the approaching north pole, so it pushes the magnet away. You must do work to push the magnet in, and that work becomes the electrical energy in the loop. If the magnet is pulled away, the flux decreases, and the induced current reverses so as to oppose the decrease. Remember: the induced effect opposes the change in flux, not the flux itself.",
   "figure": {
    "src": "assets/img/22c631145f.png",
    "alt": "Lenz’s law: as the magnet approaches, more flux threads the loop; the induced current makes a field that points back at the magnet",
    "caption": ""
   },
   "eqs": [
    "V_{emf}=-\\frac{d\\lambda}{dt}=-N\\frac{d\\Psi}{dt}"
   ],
   "eqNote": "Eq. (9.1), in volts",
   "bullets": [
    "<i>λ</i> = <i>N</i>Ψ is the flux linkage",
    "<i>N</i> is the number of turns",
    "Ψ is the flux through each turn",
    "The minus sign is Lenz’s law"
   ],
   "callout": "Lenz’s law: the induced current opposes the change in flux through the loop.<br><span class=\"soft\">Moving the magnet closer pushes more flux through the loop, so Ψ increases. The induced current makes its own B point back at the magnet, opposing that increase.</span>",
   "type": "content"
  },
  {
   "type": "experiment",
   "exp": "lenz",
   "section": "9.2",
   "kicker": "EXPERIMENT · LENZ’S LAW",
   "title": "Try it: which way does the current flow?",
   "notice": "The induced field opposes the change in flux, not the flux itself: approaching and withdrawing give opposite currents.",
   "notes": "Switch between approach and withdraw. Point out that the flux is in the same direction in both cases; only the sign of dΨ/dt changes.",
   "id": "exp-lenz"
  },
  {
   "type": "poll",
   "id": "q1",
   "qid": "q1",
   "section": "9.2",
   "kicker": "REVIEW QUESTION · FARADAY’S LAW",
   "label": "Q1 / 7",
   "lo": "LO 1",
   "src": [
    9,
    10
   ],
   "prompt": "The flux through each turn of a 100-turn coil is Ψ = (<i>t</i><sup>3</sup> − 2<i>t</i>) mWb, with <i>t</i> in seconds. The induced emf at <i>t</i> = 2 s is:",
   "options": [
    {
     "k": "A",
     "html": "1 V"
    },
    {
     "k": "B",
     "html": "−1 V"
    },
    {
     "k": "C",
     "html": "0.4 V"
    },
    {
     "k": "D",
     "html": "−0.4 V"
    }
   ],
   "correct": "B",
   "why": "<i>V</i> = −<i>N</i> dΨ/d<i>t</i> = −100(3<i>t</i><sup>2</sup> − 2) × 10<sup>−3</sup> V.  At <i>t</i> = 2 s:  <i>V</i> = −100(10)(10<sup>−3</sup>) = −1 V.",
   "figure": null,
   "eq": "V_{emf}=-\\frac{d\\lambda}{dt}=-N\\frac{d\\Psi}{dt}",
   "notes": "Try our first review question. A coil has one hundred turns, and the flux through each turn is t cubed minus two t, expressed in milliwebers. Find the induced E M F at two seconds. Write Faraday's law, work out the time derivative, and remember the conversion from milliwebers to webers. Pay particular attention to the sign. Pause the recording now and select one of the four answers before continuing to the solution.",
   "notesReveal": "The correct answer is B, minus one volt. Begin by differentiating t cubed minus two t. This gives three t squared minus two. At two seconds, the result is twelve minus two, or ten milliwebers per second. Convert to webers per second by multiplying by ten to the power of minus three. Multiply by one hundred turns and include the minus sign from Faraday's law. The result is minus one volt. A positive one volt would have the correct magnitude but the wrong polarity relative to the chosen flux orientation. Always differentiate before substituting the time."
  },
  {
   "type": "experiment",
   "exp": "faradayCalc",
   "section": "9.2",
   "kicker": "EXPERIMENT · AFTER Q1",
   "title": "Faraday calculator",
   "lockUntil": "q1",
   "notice": "Differentiate first, then substitute: the emf follows the slope of Ψ(t), not its value.",
   "notes": "Change N and t. Show that V is zero where Ψ(t) has a turning point (t = 0.816 s).",
   "id": "exp-faradayCalc"
  },
  {
   "id": "three-ways",
   "section": "9.3",
   "kicker": "9.3 · TRANSFORMER AND MOTIONAL EMF",
   "title": "Three Ways to Change the Flux",
   "src": [
    11
   ],
   "notes": "Faraday's law says that the E M F around a loop equals minus the rate of change of the magnetic flux through it. For N turns, multiply by N, which gives the flux linkage lambda. Now look closely at the flux integral. It contains two things that can change: the field B, and the surface S bounded by the loop. That gives us three cases. In case A, the loop stays fixed while B changes with time. This is transformer E M F, section 9.3A. In case B, B is steady but part of the loop moves. Here a rod slides along rails, so the surface grows. This is motional E M F, section 9.3B. In case C, both happen at once, and the E M F is the sum of a transformer term and a motional term, section 9.3C. Choose a consistent loop direction and surface normal using the right-hand rule. We take the cases one at a time, starting with the stationary loop.",
   "eqs": [
    "V_{emf}=\\oint_L\\mathbf{E}\\cdot d\\mathbf{l}=-\\frac{d}{dt}\\int_S\\mathbf{B}\\cdot d\\mathbf{S}"
   ],
   "eqNote": "Eq. (9.5), one turn; for <i>N</i> turns, <i>λ</i> = <i>N</i>Ψ. Ψ changes if B varies, if the loop moves, or both.",
   "cards": [
    {
     "head": "A · Stationary loop, time-varying B",
     "tag": "Transformer emf · 9.3A",
     "eq": "-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}",
     "img": "assets/img/945a5750eb.png"
    },
    {
     "head": "B · Moving loop, static B",
     "tag": "Motional emf · 9.3B",
     "eq": "\\oint_L(\\mathbf{u}\\times\\mathbf{B})\\cdot d\\mathbf{l}",
     "img": "assets/img/b3edbc28d5.png"
    },
    {
     "head": "C · Moving loop, time-varying B",
     "tag": "Both together · 9.3C",
     "eq": "-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}+\\oint_L(\\mathbf{u}\\times\\mathbf{B})\\cdot d\\mathbf{l}"
    }
   ],
   "type": "content"
  },
  {
   "section": "9.3",
   "kicker": "9.3A · TRANSFORMER EMF",
   "title": "Stationary Loop in a Time-Varying B Field",
   "badge": null,
   "figure": {
    "src": "assets/img/945a5750eb.png",
    "alt": "Figure 9.3 — Stationary loop in a time-varying B.",
    "caption": "Figure 9.3 — Stationary loop in a time-varying B."
   },
   "notes": "Case A: the loop is fixed and only B changes. Because the surface does not move, the time derivative can be taken inside the flux integral, where it becomes a partial derivative. The E M F equals minus the surface integral of the partial derivative of B with respect to time, dotted with the vector surface element. This is transformer E M F. Next, apply Stokes's theorem: the circulation of E around the boundary equals the surface integral of the curl of E. Since this relationship holds for any fixed surface, the integrands must be equal. We obtain the curl of E equals minus the partial derivative of B with respect to time. This is Faraday's law in differential form. In the diagram, upward flux is increasing, so the induced current generates downward flux. Notice that this induced electric field has a nonzero curl, so unlike an electrostatic field it is not conservative: its circulation around the loop is the E M F. Next, we do the opposite: hold B constant and move part of the loop.",
   "src": [
    12
   ],
   "steps": [
    {
     "text": "Loop fixed, only B changes: <i>d/dt</i> moves inside as ∂/∂<i>t</i>",
     "eqs": [
      "V_{emf}=\\oint_L\\mathbf{E}\\cdot d\\mathbf{l}=-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}\\qquad(9.6)"
     ]
    },
    {
     "text": "Apply Stokes’s theorem to the left-hand side",
     "eqs": [
      "\\int_S(\\nabla\\times\\mathbf{E})\\cdot d\\mathbf{S}=-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}"
     ]
    },
    {
     "text": "<i>S</i> is arbitrary, so the integrands are equal: Faraday’s law in point form",
     "eqs": [
      "\\nabla\\times\\mathbf{E}=-\\frac{\\partial\\mathbf{B}}{\\partial t}\\qquad(9.8)"
     ]
    }
   ],
   "type": "content",
   "id": "s12"
  },
  {
   "section": "9.3",
   "kicker": "9.3B · MOTIONAL EMF",
   "title": "Moving Loop in a Static B Field",
   "badge": null,
   "figure": {
    "src": "assets/img/b3edbc28d5.png",
    "alt": "Figure 9.5 — Rod sliding on rails in a static B.",
    "caption": "Figure 9.5 — Rod sliding on rails in a static B. The force F<i><sub>m</sub></i> on the rod is derived on the next slide."
   },
   "notes": "Case B: now hold B constant and let part of the loop move. A rod slides along the rails at velocity u. Every charge in the rod moves with it, so each charge Q feels the magnetic force Q times u cross B, which we call F sub q. With u to the right and B into the page, F sub q points up along the rod. Dividing by Q gives the motional field: E sub m equals u cross B, equation 9.9. Integrating around the closed loop gives the motional E M F, equation 9.10. Only the moving rod contributes, because the rails and the resistor are at rest. Here u, B and the rod are mutually perpendicular, so the magnitude is u B l. Check this against the flux rule from the previous slides. With the rod at position x, the flux through the loop is B l x, and its rate of change is B l times d x by d t, which is B l u. The two views agree: motional E M F is the rate at which the moving rod sweeps up flux. This E M F drives a current I up the rod and around the circuit. Once that current flows, the rod itself feels a force, labelled F sub m in the figure. We derive it next.",
   "src": [
    13
   ],
   "steps": [
    {
     "text": "Each charge feels a force F<i><sub>q</sub></i> = <i>Q</i>u × B along the rod; the motional field is",
     "eqs": [
      "\\mathbf{E}_m=\\frac{\\mathbf{F}_m}{Q}=\\mathbf{u}\\times\\mathbf{B}\\qquad(9.9)"
     ]
    },
    {
     "text": "Integrate around the loop (only moving parts contribute)",
     "eqs": [
      "V_{emf}=\\oint_L(\\mathbf{u}\\times\\mathbf{B})\\cdot d\\mathbf{l}\\qquad(9.10)"
     ]
    },
    {
     "text": "Rod of length ℓ with u ⊥ B: agrees with the flux rule",
     "eqs": [
      "V_{emf}=uB\\ell,\\qquad F_m=I\\ell B"
     ]
    }
   ],
   "type": "content",
   "id": "s13"
  },
  {
   "section": "9.3",
   "kicker": "9.3B · FORCE ON THE ROD",
   "title": "Force on the Rod: From Lorentz Force to <i>I</i>ℓ × B",
   "badge": null,
   "figure": {
    "src": "assets/img/b3edbc28d5.png",
    "alt": "Figure 9.5 — Rod sliding on rails in a static B.",
    "caption": ""
   },
   "notes": "Once current flows, a charge in the rod has two velocities: the rod's velocity u, to the right, and a drift velocity u sub d along the rod, which is what makes up the current. So the Lorentz force on a charge element d Q has two parts. The part from u points along the rod. That is the force we just used to obtain the motional E M F. The part from the drift velocity points across the rod. Now use the idea of a current element. A charge d Q drifting through a displacement d l in a time d t gives d Q times u sub d equals d Q times d l over d t, which is I d l, because d Q over d t is the current I. So the sideways force on each current element is I d l cross B. The charges pass this force on to the rod itself. Integrating along the rod of length l in a uniform field gives the force on the rod: F sub m equals I times l cross B. With l pointing up and B into the page, F sub m has magnitude I l B and points along minus x, opposite to the motion. This is Lenz's law in mechanical form. Now check the energy. The power needed to keep the rod moving is F sub m times u, which is I l B u. Since u B l is the E M F, this equals I times V emf, which is I squared R, the power dissipated in the resistor. Mechanical work becomes electrical energy. That is how a generator works. A motor runs the same physics in reverse: the force I l cross B turns the armature, as the next slide shows.",
   "src": [
    14
   ],
   "callout": "F<i><sub>m</sub></i> points along −<i>x</i>, against u: the induced current brakes the rod (Lenz’s law). The work done pushing the rod becomes <i>I</i>²<i>R</i> heat in <i>R</i>.",
   "steps": [
    {
     "text": "With current flowing, each charge <i>Q</i> moves with the rod (u) and drifts along it (u<i><sub>d</sub></i>):",
     "eqs": [
      "d\\mathbf{F}=dQ\\,(\\mathbf{u}+\\mathbf{u}_d)\\times\\mathbf{B}=\\underbrace{dQ\\,\\mathbf{u}\\times\\mathbf{B}}_{\\text{along rod}\\,\\to\\,V_{emf}}+\\underbrace{dQ\\,\\mathbf{u}_d\\times\\mathbf{B}}_{\\text{across rod}}"
     ]
    },
    {
     "text": "The drifting charge is a current element, so the sideways part gives",
     "eqs": [
      "dQ\\,\\mathbf{u}_d=dQ\\,\\frac{d\\mathbf{l}}{dt}=I\\,d\\mathbf{l}\\quad\\Longrightarrow\\quad d\\mathbf{F}_m=I\\,d\\mathbf{l}\\times\\mathbf{B}"
     ]
    },
    {
     "text": "Integrate along the rod (length ℓ, uniform B), then check the power",
     "eqs": [
      "\\mathbf{F}_m=I\\,\\boldsymbol{\\ell}\\times\\mathbf{B}=-I\\ell B\\,\\mathbf{a}_x,\\qquad F_m u=I\\ell Bu=I\\,V_{emf}=I^2R"
     ]
    }
   ],
   "type": "content",
   "id": "s14"
  },
  {
   "type": "experiment",
   "exp": "rod",
   "section": "9.3",
   "kicker": "EXPERIMENT · MOTIONAL EMF",
   "title": "Sliding-rod generator",
   "notice": "Push harder (bigger u) and the brake force grows too: the mechanical power F·u always equals the I²R heat in the resistor.",
   "notes": "Vary B, ℓ, u and R. Watch the energy-balance check stay green: that is energy conservation, and it is how a generator works.",
   "id": "exp-rod"
  },
  {
   "id": "machines",
   "section": "9.3",
   "kicker": "9.3B · APPLICATION",
   "title": "Motional emf in Electrical Machines",
   "src": [
    15
   ],
   "notes": "This rotating machine is a practical example. The armature coil rotates between north and south magnetic poles. As the active sides move across the field, the cross product of velocity and magnetic flux density produces an E M F along the conductors. The induced voltage reverses every half turn. The split-ring commutator turns with the coil, and two fixed brushes press on its segments to connect the coil to the external terminals. The commutator reverses these connections at the same time, giving a unidirectional, pulsating terminal voltage. It does not make the voltage perfectly constant. A generator converts mechanical energy into electrical energy; a motor uses electrical energy to produce motion: the force I l cross B on the armature conductors produces the torque, while their motion develops a back E M F. Both machines rely on the two effects we have just derived. Next we combine the two induction mechanisms.",
   "figure": {
    "src": "assets/img/92aea65373.png",
    "alt": "Figure 9.4 — A direct-current machine.",
    "caption": "Figure 9.4 — A direct-current machine: armature coil, brushes and two-bar commutator."
   },
   "bullets": [
    "The armature coil rotates between the N and S poles.",
    "Its sides cut flux, so u × B drives charge along them.",
    "The two-bar commutator swaps the connections every half turn, so the output is dc."
   ],
   "callout": "Generators, motors and alternators all run on motional emf and the force <i>I</i>ℓ × B.",
   "type": "content"
  },
  {
   "type": "experiment",
   "exp": "dcMachine",
   "section": "9.3",
   "kicker": "EXPERIMENT · DC MACHINE",
   "title": "What does the commutator do?",
   "notice": "Without the commutator the coil voltage is ac; with it the terminal voltage is unidirectional but pulsating, not constant.",
   "notes": "Toggle the commutator. Ask what would make the output smoother (more coils, more commutator segments).",
   "id": "exp-dcMachine"
  },
  {
   "id": "general",
   "section": "9.3",
   "kicker": "9.3C · GENERAL CASE",
   "title": "Moving Loop in a Time-Varying Field",
   "src": [
    16
   ],
   "notes": "In the general case, both the field and the circuit geometry can change. The total E M F is the sum of two contributions: minus the surface integral of the partial time derivative of B, and the closed line integral of u cross B. In the first term, freeze the loop at its instantaneous position. The second term accounts for its motion. Do not count the moving boundary twice. Alternatively, calculate the total magnetic flux through the moving loop and take its negative total time derivative. This flux rule is especially useful for the continuous sliding and rotating circuits studied here. We will compare the two approaches in a worked example.",
   "eqs": [
    "V_{emf}=\\oint_L\\mathbf{E}\\cdot d\\mathbf{l}=\\underbrace{-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}}_{\\text{transformer}}+\\underbrace{\\oint_L(\\mathbf{u}\\times\\mathbf{B})\\cdot d\\mathbf{l}}_{\\text{motional}}"
   ],
   "cards": [
    {
     "head": "Shortcut that always works (9.4)",
     "eq": "V_{emf}=-\\frac{\\partial\\Psi}{\\partial t},\\qquad \\Psi(t)=\\int_{S(t)}\\mathbf{B}\\cdot d\\mathbf{S}"
    }
   ],
   "bullets": [
    "In the transformer term, treat the loop as frozen. The motional term handles the motion.",
    "Using Ψ(<i>t</i>) instead avoids splitting the two effects: find the total flux through the moving boundary, then differentiate."
   ],
   "type": "content"
  },
  {
   "type": "poll",
   "id": "q2",
   "qid": "q2",
   "section": "9.3",
   "kicker": "CONCEPT CHECK · TYPES OF EMF",
   "label": "Q2 / 7",
   "lo": "LO 2–3",
   "src": [
    17,
    18
   ],
   "prompt": "A loop rotates about the <i>y</i>-axis in the field B = <i>B</i><sub>o</sub> sin <i>ωt</i> a<sub>x</sub> Wb/m². The voltage induced in the loop is due to:",
   "options": [
    {
     "k": "A",
     "html": "Motional emf only"
    },
    {
     "k": "B",
     "html": "Transformer emf only"
    },
    {
     "k": "C",
     "html": "Neither"
    },
    {
     "k": "D",
     "html": "A combination of motional and transformer emf"
    }
   ],
   "correct": "D",
   "why": "The loop rotates, so the area it presents to B changes (motional). B itself varies as sin <i>ωt</i> (transformer). Both terms of eq. (9.15) are non-zero.",
   "figure": {
    "src": "assets/img/88ee0799bf.png",
    "alt": "A rotating loop (cf. Figure 9.7).",
    "caption": "A rotating loop (cf. Figure 9.7)."
   },
   "eq": null,
   "notes": "Consider a loop rotating about the y axis. The magnetic flux density points in the x direction and varies sinusoidally with time. Which mechanism produces the induced voltage? Ask two separate questions: does the circuit move, and does the field change at a fixed point? Pause the recording and select the most appropriate option. Try to justify your choice without relying on a formula alone.",
   "notesReveal": "The answer is D, a combination of motional and transformer E M F. Rotation changes the projection of the loop area onto the magnetic field direction, producing a motional contribution. The field also varies as sine omega t, producing a transformer contribution. Both mechanisms are generally present, although either contribution may vanish at particular instants. The key is to identify the mechanisms before doing calculations. We will apply exactly this classification in the following example."
  },
  {
   "id": "ex91",
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.1",
   "badge": "EXAMPLE 9.1",
   "problem": "A conducting bar slides freely over two rails (Fig. 9.6). Find the induced voltage in the bar when: (a) it is fixed at <i>y</i> = 8 cm, B = 4 cos 10<sup>6</sup><i>t</i> a<sub>z</sub> mWb/m²; (b) u = 20a<sub>y</sub> m/s, B = 4a<sub>z</sub> mWb/m²; (c) u = 20a<sub>y</sub> m/s, B = 4 cos(10<sup>6</sup><i>t</i> − <i>y</i>) a<sub>z</sub> mWb/m².",
   "src": [
    19
   ],
   "notes": "Example nine point one contains three cases for a conducting bar sliding on rails six centimetres apart. The bar lies along the x direction. In part A it remains at y equals eight centimetres while B varies with time. In part B it moves at twenty metres per second in the positive y direction through a static field. In part C it moves through a field varying in both time and position. Notice that the flux density is given in milliwebers per square metre, equivalent to milliteslas. Convert all lengths to metres and flux densities to teslas. Before continuing, decide which induction equation applies to each case.",
   "figure": {
    "src": "assets/img/c324a9a0c1.png",
    "alt": "Figure 9.6 — Bar sliding on rails 6 cm apart.",
    "caption": "Figure 9.6 — Bar sliding on rails 6 cm apart."
   },
   "eqs": [
    "V_{emf}=\\oint_L\\mathbf{E}\\cdot d\\mathbf{l}=\\underbrace{-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}}_{\\text{transformer}}+\\underbrace{\\oint_L(\\mathbf{u}\\times\\mathbf{B})\\cdot d\\mathbf{l}}_{\\text{motional}}"
   ],
   "bullets": [
    "(a) Bar fixed, B changes: transformer emf",
    "(b) B static, bar moves: motional emf",
    "(c) Both: use eq. (9.15), or find Ψ(<i>t</i>) and use <i>V</i> = −∂Ψ/∂<i>t</i>"
   ],
   "bulletsHead": "Plan",
   "callout": "The rails are ℓ = 6 cm apart; the bar runs along a<sub>x</sub>.",
   "type": "content"
  },
  {
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.1 (CONTINUED)",
   "title": null,
   "badge": "EXAMPLE 9.1",
   "figure": {
    "src": "assets/img/c324a9a0c1.png",
    "alt": "Figure 9.6",
    "caption": "Figure 9.6"
   },
   "notes": "For part A, the fixed loop area is 0.06 × 0.08, or 0.0048 square metres. Differentiating the flux density gives -4000 sin (10^6 t) T/S. Faraday's minus sign reverses this, so the voltage is 19.2 times that sine, in volts. For part B, velocity points along positive y and B along positive z, so their cross product points along positive x. The indicated voltage integration runs in the opposite direction. Multiply 20 by 0.004 by 0.06, and apply the negative sign. The result is -4.8 millivolts.",
   "src": [
    20
   ],
   "problem": "A conducting bar slides freely over two rails (Fig. 9.6). Find the induced voltage in the bar when: (a) it is fixed at <i>y</i> = 8 cm, B = 4 cos 10<sup>6</sup><i>t</i> a<sub>z</sub> mWb/m²; (b) u = 20a<sub>y</sub> m/s, B = 4a<sub>z</sub> mWb/m²; (c) u = 20a<sub>y</sub> m/s, B = 4 cos(10<sup>6</sup><i>t</i> − <i>y</i>) a<sub>z</sub> mWb/m².",
   "subtitle": "Solution (1 of 3): parts (a) and (b).",
   "steps": [
    {
     "text": "(a) Transformer emf over the area 0 ≤ x ≤ 0.06, 0 ≤ y ≤ 0.08",
     "eqs": [
      "V_{emf}=-\\int_S\\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}=\\int_0^{0.08}\\!\\!\\int_0^{0.06}4(10^{-3})(10^{6})\\sin 10^{6}t\\,dx\\,dy"
     ]
    },
    {
     "text": "(a) Result: Current flows from P to Q  in the rod when  B is increasing (Lenz’s law)",
     "eqs": [
      "V_{emf}=19.2\\sin 10^{6}t\\ \\text{V}"
     ]
    }
   ],
   "part": "1 of 2",
   "type": "content",
   "id": "s20"
  },
  {
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.1 (CONTINUED)",
   "title": null,
   "badge": "EXAMPLE 9.1",
   "figure": {
    "src": "assets/img/c324a9a0c1.png",
    "alt": "Figure 9.6",
    "caption": "Figure 9.6"
   },
   "notes": "(continued) For part A, the fixed loop area is 0.06 × 0.08, or 0.0048 square metres. Differentiating the flux density gives -4000 sin (10^6 t) T/S. Faraday's minus sign reverses this, so the voltage is 19.2 times that sine, in volts. For part B, velocity points along positive y and B along positive z, so their cross product points along positive x. The indicated voltage integration runs in the opposite direction. Multiply 20 by 0.004 by 0.06, and apply the negative sign. The result is -4.8 millivolts.",
   "src": [
    20
   ],
   "problem": "A conducting bar slides freely over two rails (Fig. 9.6). Find the induced voltage in the bar when: (a) it is fixed at <i>y</i> = 8 cm, B = 4 cos 10<sup>6</sup><i>t</i> a<sub>z</sub> mWb/m²; (b) u = 20a<sub>y</sub> m/s, B = 4a<sub>z</sub> mWb/m²; (c) u = 20a<sub>y</sub> m/s, B = 4 cos(10<sup>6</sup><i>t</i> − <i>y</i>) a<sub>z</sub> mWb/m².",
   "subtitle": "Solution (1 of 3): parts (a) and (b).",
   "steps": [
    {
     "text": "(b) Motional emf: integrate along the bar, against the current",
     "eqs": [
      "V_{emf}=\\int_{\\ell}^{0}(u\\,\\mathbf{a}_y\\times B\\,\\mathbf{a}_z)\\cdot dx\\,\\mathbf{a}_x=-uB\\ell"
     ]
    },
    {
     "text": "(b) Result",
     "eqs": [
      "V_{emf}=-(20)(4\\times10^{-3})(0.06)=-4.8\\ \\text{mV}"
     ]
    }
   ],
   "part": "2 of 2",
   "stepStart": 2,
   "type": "content",
   "id": "s20-2"
  },
  {
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.1 (CONTINUED)",
   "title": null,
   "badge": "EXAMPLE 9.1",
   "figure": {
    "src": "assets/img/c324a9a0c1.png",
    "alt": "Figure 9.6",
    "caption": "Figure 9.6"
   },
   "notes": "For part C, use the two-term method. Hold the bar at its current y position while differentiating the magnetic flux density. Integrate over x from zero to zero point zero six and over the y coordinate from zero to the bar position. The transformer term is two hundred and forty times the difference between cosine of one million t minus y and cosine of one million t, with the sign set by the chosen loop orientation. In the positive-z flux convention used for part A, the order is cosine of one million t minus y, minus cosine of one million t. The motional term is minus zero point zero zero four eight times cosine of one million t minus y. The motional amplitude is small compared with the individual two hundred and forty volt terms, but it need not be negligible near cancellation. Keep the exact expression when precision is important. Applying the identity, the bracket simplifies to plus four hundred and eighty times sine of one million t minus y over two, times sine of y over two, in volts. (Corrected: the original slide showed a minus sign.)",
   "src": [
    21
   ],
   "problem": "A conducting bar slides freely over two rails (Fig. 9.6). Find the induced voltage in the bar when: (a) it is fixed at <i>y</i> = 8 cm, B = 4 cos 10<sup>6</sup><i>t</i> a<sub>z</sub> mWb/m²; (b) u = 20a<sub>y</sub> m/s, B = 4a<sub>z</sub> mWb/m²; (c) u = 20a<sub>y</sub> m/s, B = 4 cos(10<sup>6</sup><i>t</i> − <i>y</i>) a<sub>z</sub> mWb/m².",
   "subtitle": "Solution (2 of 3): part (c), Method 1, using both terms of eq. (9.15).",
   "steps": [
    {
     "text": "Transformer term (bar frozen at y) plus motional term",
     "eqs": [
      "V_{emf}=\\int_0^{0.06}\\!\\!\\int_0^{y}4(10^{-3})(10^{6})\\sin(10^{6}t-y^{\\prime})\\,dy^{\\prime}dx",
      "\\qquad+\\int_{0.06}^{0}\\!\\left[20\\mathbf{a}_y\\times 4(10^{-3})\\cos(10^{6}t-y)\\mathbf{a}_z\\right]\\cdot dx\\,\\mathbf{a}_x"
     ]
    },
    {
     "text": "Evaluate both integrals",
     "eqs": [
      "V_{emf}=240\\cos(10^{6}t-y)-240\\cos 10^{6}t-4.8(10^{-3})\\cos(10^{6}t-y)"
     ]
    },
    {
     "text": "Motional part is negligible; use cos A − cos B = −2 sin[(A+B)/2] sin[(A−B)/2]",
     "eqs": [
      "V_{emf}\\simeq 240\\cos(10^{6}t-y)-240\\cos 10^{6}t",
      "=480\\sin\\!\\left(10^{6}t-\\tfrac{y}{2}\\right)\\sin\\tfrac{y}{2}\\ \\text{V}"
     ]
    }
   ],
   "type": "content",
   "corrected": "Sign corrected: +480 (original slide showed −480).",
   "id": "s21"
  },
  {
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.1 (CONTINUED)",
   "title": null,
   "badge": "EXAMPLE 9.1",
   "figure": {
    "src": "assets/img/c324a9a0c1.png",
    "alt": "Figure 9.6",
    "caption": "Figure 9.6"
   },
   "notes": "The second method uses the total flux. Integrate B over the rectangular loop at its instantaneous position. For positive-z flux, the result is zero point zero zero zero two four times the difference between sine of one million t and sine of one million t minus y, in webers. With the assumed initial position y equals zero, substitute y equals twenty t. Now take the negative total time derivative. The first sine contributes a factor of one million; the second contributes one million minus twenty. This gives two hundred and forty times cosine of nine hundred and ninety-nine thousand nine hundred and eighty t, minus two hundred and forty times cosine of one million t, minus zero point zero zero four eight times cosine of nine hundred and ninety-nine thousand nine hundred and eighty t. The exact result agrees with the two-term method under the same orientation.",
   "src": [
    22
   ],
   "problem": "A conducting bar slides freely over two rails (Fig. 9.6). Find the induced voltage in the bar when: (a) it is fixed at <i>y</i> = 8 cm, B = 4 cos 10<sup>6</sup><i>t</i> a<sub>z</sub> mWb/m²; (b) u = 20a<sub>y</sub> m/s, B = 4a<sub>z</sub> mWb/m²; (c) u = 20a<sub>y</sub> m/s, B = 4 cos(10<sup>6</sup><i>t</i> − <i>y</i>) a<sub>z</sub> mWb/m².",
   "subtitle": "Solution (3 of 3): part (c), Method 2, using V = −∂Ψ/∂t.",
   "steps": [
    {
     "text": "Total flux through the loop when the bar is at y",
     "eqs": [
      "\\Psi=\\int_0^{y}\\!\\!\\int_0^{0.06}4\\cos(10^{6}t-y^{\\prime})\\,dx\\,dy^{\\prime}",
      "=-0.24\\sin(10^{6}t-y)+0.24\\sin10^{6}t\\ \\text{mWb}"
     ]
    },
    {
     "text": "The bar moves: y = ut = 20t, so Ψ depends on t only",
     "eqs": [
      "\\Psi=-0.24\\sin(10^{6}t-20t)+0.24\\sin 10^{6}t\\ \\text{mWb}"
     ]
    },
    {
     "text": "Differentiate: same result as Method 1",
     "eqs": [
      "V_{emf}=-\\frac{\\partial\\Psi}{\\partial t}\\simeq 240\\cos(10^{6}t-y)-240\\cos 10^{6}t\\ \\text{V}"
     ]
    }
   ],
   "type": "content",
   "id": "s22"
  },
  {
   "type": "experiment",
   "exp": "threeWays",
   "section": "9.3",
   "kicker": "EXPERIMENT · EXAMPLE 9.1",
   "title": "Transformer, motional, or both?",
   "notice": "In case (c) the two 240 V transformer terms nearly cancel near y = 0, and the 4.8 mV motional term rides on top.",
   "notes": "Switch between cases (a), (b), (c). Ask students to predict the waveform before you switch.",
   "id": "exp-threeWays"
  },
  {
   "type": "exercise",
   "id": "ex1",
   "section": "9.3",
   "kicker": "EXERCISE · MOTIONAL EMF (PRACTICE EXERCISE 9.1)",
   "badge": "EXERCISE 1",
   "src": [
    23,
    24
   ],
   "notes": "Here is a practice exercise on the sliding rod. Use the given flux density of zero point five tesla, resistance of twenty ohms, rod length of ten centimetres and speed of eight metres per second. Find the magnitude of the induced E M F, the current, the magnetic force vector and the resistor power. Use the stated magnetic field direction for the current direction; the diagram is a geometry reference. As a final check, compare the mechanical power supplied to the rod with the electrical power dissipated. Pause the recording for about three minutes and work through all four parts independently.",
   "timer": 180,
   "problem": "In Fig. 9.5 let B = 0.5a<sub>z</sub> Wb/m², <i>R</i> = 20 Ω, ℓ = 10 cm, and let the rod move at a constant u = 8a<sub>x</sub> m/s. Find (a) the induced emf, (b) the current, (c) the motional force on the rod, (d) the power dissipated in <i>R</i>.",
   "figure": {
    "src": "assets/img/b3edbc28d5.png",
    "alt": "Figure 9.5 — Rod moving on rails in a static B.",
    "caption": "Figure 9.5 — Rod moving on rails in a static B."
   },
   "bullets": [
    "Which formula gives the emf for a rod ⊥ B?",
    "Which way does the force on the rod point?",
    "How can you check (c) against (d)?"
   ],
   "bulletsHead": "Your turn",
   "callout": "Work it in pairs for three minutes. The solution is on the next slide.",
   "numeric": [
    {
     "id": "a",
     "label": "(a) Induced emf",
     "unit": "V",
     "answer": 0.4
    },
    {
     "id": "b",
     "label": "(b) Current",
     "unit": "mA",
     "answer": 20
    },
    {
     "id": "c",
     "label": "(c) Force magnitude",
     "unit": "mN",
     "answer": 1
    },
    {
     "id": "d",
     "label": "(d) Power in R",
     "unit": "mW",
     "answer": 8
    }
   ]
  },
  {
   "section": "9.3",
   "kicker": "EXERCISE · MOTIONAL EMF (SOLUTION)",
   "title": null,
   "badge": "EXERCISE 1",
   "figure": {
    "src": "assets/img/b3edbc28d5.png",
    "alt": "Figure 9.5",
    "caption": "Figure 9.5"
   },
   "notes": "Start with the voltage magnitude: eight times zero point five times zero point one gives zero point four volts. Divide by twenty ohms to obtain zero point zero two amperes, or twenty milliamperes. The force magnitude is current times length times magnetic flux density. This gives zero point zero zero one newton, or one millinewton, directed along negative x. The resistor power is current squared times resistance, giving eight milliwatts. The external force needed to maintain constant speed supplies positive eight milliwatts, matching the electrical dissipation. The magnetic drag force itself does negative mechanical work. This energy balance is an excellent way to check the result.",
   "src": [
    24
   ],
   "subtitle": "Solution",
   "steps": [
    {
     "text": "(a) Rod ⊥ B: motional emf",
     "eqs": [
      "V_{emf}=uB\\ell=(8)(0.5)(0.1)=0.4\\ \\text{V}"
     ]
    },
    {
     "text": "(b) Current",
     "eqs": [
      "I=V_{emf}/R=0.4/20=20\\ \\text{mA}"
     ]
    }
   ],
   "part": "1 of 2",
   "type": "content",
   "solutionOf": "ex1",
   "id": "s24"
  },
  {
   "section": "9.3",
   "kicker": "EXERCISE · MOTIONAL EMF (SOLUTION)",
   "title": null,
   "badge": "EXERCISE 1",
   "figure": {
    "src": "assets/img/b3edbc28d5.png",
    "alt": "Figure 9.5",
    "caption": "Figure 9.5"
   },
   "notes": "(continued) Start with the voltage magnitude: eight times zero point five times zero point one gives zero point four volts. Divide by twenty ohms to obtain zero point zero two amperes, or twenty milliamperes. The force magnitude is current times length times magnetic flux density. This gives zero point zero zero one newton, or one millinewton, directed along negative x. The resistor power is current squared times resistance, giving eight milliwatts. The external force needed to maintain constant speed supplies positive eight milliwatts, matching the electrical dissipation. The magnetic drag force itself does negative mechanical work. This energy balance is an excellent way to check the result.",
   "src": [
    24
   ],
   "subtitle": "Solution",
   "steps": [
    {
     "text": "(c) Force on the rod opposes its motion (Lenz)",
     "eqs": [
      "F_m=I\\ell B=(0.02)(0.1)(0.5)=1\\ \\text{mN}\\;\\Rightarrow\\;\\mathbf{F}_m=-1\\,\\mathbf{a}_x\\ \\text{mN}"
     ]
    },
    {
     "text": "(d) Power in R",
     "eqs": [
      "P=I^{2}R=(0.02)^{2}(20)=8\\ \\text{mW}"
     ]
    }
   ],
   "part": "2 of 2",
   "stepStart": 2,
   "type": "content",
   "callout": "Check: <i>F</i>·<i>u</i> = (1 mN)(8 m/s) = 8 mW = <i>I</i><sup>2</sup><i>R</i> ✓",
   "solutionOf": "ex1",
   "id": "s24-2"
  },
  {
   "id": "ex92",
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.2",
   "badge": "EXAMPLE 9.2",
   "problem": "The loop of Fig. 9.7 is in a uniform field B = 50a<sub>x</sub> mWb/m². Side DC cuts the flux lines at 50 Hz, and the loop lies in the <i>yz</i>-plane at <i>t</i> = 0. Find (a) the induced emf at <i>t</i> = 1 ms, (b) the induced current at <i>t</i> = 3 ms.",
   "src": [
    25
   ],
   "notes": "Example nine point two considers a rotating rectangular loop in a uniform static magnetic field of fifty milliteslas along positive x. The loop initially lies in the y z plane and rotates at fifty hertz. Its radius is four centimetres, the moving side is three centimetres long, and resistance is zero point one ohm. Because B is static, we use motional E M F. Side A B lies on the rotation axis; side D C provides the relevant contribution to the line integral. The radial sides have no contribution because the motional field is axial. Cylindrical coordinates will make the calculation easier.",
   "figure": {
    "src": "assets/img/88ee0799bf.png",
    "alt": "Figure 9.7 — Rotating loop; polarity is for increasing emf.",
    "caption": "Figure 9.7 — Rotating loop; polarity is for increasing emf."
   },
   "bullets": [
    "B is static, so the emf is motional",
    "Side DC moves on a circle: u = ρω a<sub>φ</sub>",
    "Write B in cylindrical components, then integrate (u × B)·dl along DC"
   ],
   "bulletsHead": "Plan",
   "callout": "From the figure: ρ = AD = 4 cm, DC = 3 cm, <i>R</i> = 0.1 Ω.",
   "type": "content"
  },
  {
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.2 (CONTINUED)",
   "title": null,
   "badge": "EXAMPLE 9.2",
   "figure": {
    "src": "assets/img/88ee0799bf.png",
    "alt": "Figure 9.7",
    "caption": "Figure 9.7"
   },
   "notes": "Convert fifty hertz to angular speed: two pi times fifty equals one hundred pi radians per second. The moving side has velocity rho omega along the azimuthal unit vector. Express B in cylindrical components: its radial component is B naught times cosine phi and its azimuthal component is minus B naught times sine phi. Taking the cross product gives minus rho omega B naught cosine phi in the z direction. Integrate along D C for zero point zero three metres. This gives minus six pi cosine phi millivolts. Initially phi is pi over two, so the voltage becomes six pi sine of one hundred pi t millivolts. At one millisecond it is about five point eight two five millivolts. At three milliseconds, divide the instantaneous voltage by zero point one ohm to obtain approximately zero point one five two five amperes.",
   "src": [
    26
   ],
   "problem": "The loop of Fig. 9.7 is in a uniform field B = 50a<sub>x</sub> mWb/m². Side DC cuts the flux lines at 50 Hz, and the loop lies in the <i>yz</i>-plane at <i>t</i> = 0. Find (a) the induced emf at <i>t</i> = 1 ms, (b) the induced current at <i>t</i> = 3 ms.",
   "subtitle": "Solution",
   "steps": [
    {
     "text": "Velocity of side DC, and B in cylindrical form (B<sub>o</sub> = 0.05, ω = 100π)",
     "eqs": [
      "\\mathbf{u}=\\rho\\omega\\,\\mathbf{a}_\\phi,\\qquad \\mathbf{B}=B_o(\\cos\\phi\\,\\mathbf{a}_\\rho-\\sin\\phi\\,\\mathbf{a}_\\phi)"
     ]
    },
    {
     "text": "Cross product, then integrate along DC (z from 0 to 0.03 m)",
     "eqs": [
      "\\mathbf{u}\\times\\mathbf{B}=-\\rho\\omega B_o\\cos\\phi\\,\\mathbf{a}_z\\;\\Rightarrow\\;V_{emf}=-6\\pi\\cos\\phi\\ \\text{mV}"
     ]
    }
   ],
   "part": "1 of 2",
   "type": "content",
   "id": "s26"
  },
  {
   "section": "9.3",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.2 (CONTINUED)",
   "title": null,
   "badge": "EXAMPLE 9.2",
   "figure": {
    "src": "assets/img/88ee0799bf.png",
    "alt": "Figure 9.7",
    "caption": "Figure 9.7"
   },
   "notes": "(continued) Convert fifty hertz to angular speed: two pi times fifty equals one hundred pi radians per second. The moving side has velocity rho omega along the azimuthal unit vector. Express B in cylindrical components: its radial component is B naught times cosine phi and its azimuthal component is minus B naught times sine phi. Taking the cross product gives minus rho omega B naught cosine phi in the z direction. Integrate along D C for zero point zero three metres. This gives minus six pi cosine phi millivolts. Initially phi is pi over two, so the voltage becomes six pi sine of one hundred pi t millivolts. At one millisecond it is about five point eight two five millivolts. At three milliseconds, divide the instantaneous voltage by zero point one ohm to obtain approximately zero point one five two five amperes.",
   "src": [
    26
   ],
   "problem": "The loop of Fig. 9.7 is in a uniform field B = 50a<sub>x</sub> mWb/m². Side DC cuts the flux lines at 50 Hz, and the loop lies in the <i>yz</i>-plane at <i>t</i> = 0. Find (a) the induced emf at <i>t</i> = 1 ms, (b) the induced current at <i>t</i> = 3 ms.",
   "subtitle": "Solution",
   "steps": [
    {
     "text": "Loop in the yz-plane at t = 0, so φ = ωt + π/2",
     "eqs": [
      "V_{emf}=6\\pi\\sin(100\\pi t)\\ \\text{mV},\\qquad i=\\frac{V_{emf}}{R}=60\\pi\\sin(100\\pi t)\\ \\text{mA}"
     ]
    },
    {
     "text": "Evaluate",
     "eqs": [
      "(a)\\ V_{emf}(1\\,\\text{ms})=5.825\\ \\text{mV}\\qquad (b)\\ i(3\\,\\text{ms})=0.1525\\ \\text{A}"
     ]
    }
   ],
   "part": "2 of 2",
   "stepStart": 2,
   "type": "content",
   "id": "s26-2"
  },
  {
   "type": "experiment",
   "exp": "rotLoop",
   "section": "9.3",
   "kicker": "EXPERIMENT · ROTATING LOOP",
   "title": "Rotating loop: static or time-varying B",
   "notice": "With static B the emf is purely motional; make B vary as sin ωt and a transformer term appears as well (Q2).",
   "notes": "Start with static B and check the readouts against Example 9.2. Then switch B to time-varying.",
   "id": "exp-rotLoop"
  },
  {
   "type": "exercise",
   "id": "ex2",
   "section": "9.3",
   "kicker": "EXERCISE · TRANSFORMER EMF (PRACTICE EXERCISE 9.3)",
   "badge": "EXERCISE 2",
   "src": [
    27
   ],
   "notes": "Try this transformer problem before looking closely at the displayed working. The primary has five hundred turns, the secondary three hundred, and the applied voltage is one hundred and twenty volts. Pause the recording and calculate the secondary voltage assuming an ideal transformer. Now compare your answer. Both windings link the same flux, so the induced voltage per turn is the same. Divide the two Faraday equations to cancel the flux derivative. The voltage magnitude ratio is three hundred over five hundred. Multiply by one hundred and twenty to obtain seventy-two volts, using the same voltage convention as the primary. The core area and frequency cancel from this ideal ratio.",
   "timer": 120,
   "problem": "A magnetic core of uniform cross section 4 cm² is connected to a 120 V, 60 Hz generator as shown in Fig. 9.9. Calculate the induced emf <i>V</i><sub>2</sub> in the secondary coil.",
   "figure": {
    "src": "assets/img/48bc465c05.png",
    "alt": "Figure 9.9 — Core with N₁ = 500 and N₂ = 300.",
    "caption": "Figure 9.9 — Core with N₁ = 500 and N₂ = 300."
   },
   "numeric": [
    {
     "id": "a",
     "label": "Secondary emf V₂",
     "unit": "V",
     "answer": 72
    }
   ]
  },
  {
   "section": "9.3",
   "kicker": "EXERCISE · TRANSFORMER EMF (PRACTICE EXERCISE 9.3)",
   "title": null,
   "badge": "EXERCISE 2",
   "figure": {
    "src": "assets/img/48bc465c05.png",
    "alt": "Figure 9.9 — Core with N₁ = 500 and N₂ = 300.",
    "caption": "Figure 9.9 — Core with N₁ = 500 and N₂ = 300."
   },
   "notes": "Try this transformer problem before looking closely at the displayed working. The primary has five hundred turns, the secondary three hundred, and the applied voltage is one hundred and twenty volts. Pause the recording and calculate the secondary voltage assuming an ideal transformer. Now compare your answer. Both windings link the same flux, so the induced voltage per turn is the same. Divide the two Faraday equations to cancel the flux derivative. The voltage magnitude ratio is three hundred over five hundred. Multiply by one hundred and twenty to obtain seventy-two volts, using the same voltage convention as the primary. The core area and frequency cancel from this ideal ratio.",
   "src": [
    27
   ],
   "subtitle": "Solution",
   "steps": [
    {
     "text": "One flux Ψ links both coils",
     "eqs": [
      "V_1=N_1\\frac{d\\Psi}{dt},\\quad V_2=N_2\\frac{d\\Psi}{dt}"
     ]
    },
    {
     "text": "Take the ratio",
     "eqs": [
      "\\frac{V_2}{V_1}=\\frac{N_2}{N_1}"
     ]
    },
    {
     "text": "Result",
     "eqs": [
      "V_2=120\\cdot\\frac{300}{500}=72\\ \\text{V}"
     ]
    }
   ],
   "type": "content",
   "callout": "The transformer equation is just Faraday’s law applied twice. The core area and the frequency cancel in the ratio.",
   "solutionOf": "ex2",
   "id": "s27"
  },
  {
   "type": "experiment",
   "exp": "transformer",
   "section": "9.3",
   "kicker": "EXPERIMENT · TRANSFORMER",
   "title": "What sets V₂?",
   "notice": "Change the core area or the frequency: the flux changes, but V₂/V₁ stays N₂/N₁.",
   "notes": "Vary area and frequency first, then the turns. Only the turns ratio matters for the ideal transformer.",
   "id": "exp-transformer"
  },
  {
   "type": "poll",
   "id": "q3",
   "qid": "q3",
   "section": "9.3",
   "kicker": "REVIEW QUESTION · INDUCED EMF",
   "label": "Q3 / 7",
   "lo": "LO 1",
   "src": [
    28,
    29
   ],
   "prompt": "Two coils, identical except that coil 2 is split, lie in a uniform B that decreases at a constant rate (Fig. 9.18). Which statement is true?",
   "options": [
    {
     "k": "A",
     "html": "An emf is induced in both coils"
    },
    {
     "k": "B",
     "html": "An emf is induced only in split coil 2"
    },
    {
     "k": "C",
     "html": "Equal Joule heating occurs in both coils"
    },
    {
     "k": "D",
     "html": "Joule heating occurs in neither coil"
    }
   ],
   "correct": "A",
   "why": "The emf, −dΨ/d<i>t</i>, depends only on the changing flux, not on whether the circuit is closed. Coil 2 has an emf but no current, so only coil 1 heats up.",
   "figure": {
    "src": "assets/img/5d73530b5f.png",
    "alt": "Figure 9.18 — Closed coil 1, split coil 2.",
    "caption": "Figure 9.18 — Closed coil 1, split coil 2."
   },
   "eq": null,
   "notes": "Look at the two coils. They enclose the same changing magnetic flux, but the second has a break in its conducting path. Which statement is true about induced E M F and heating? Think carefully about the difference between an induced voltage and a sustained current. Pause the recording and choose an answer before moving to the explanation.",
   "notesReveal": "The answer is A. Both coils experience the same changing magnetic flux, so both have an induced E M F associated with the loop path. In the split coil, charge redistribution produces a voltage across the gap, but there is no sustained conduction current around the open circuit in the idealised model. The closed coil carries current and dissipates energy as I squared R heating. The split coil does not have this circulating-current heating. Remember that a voltage can exist even when a circuit is open, just as it can across an unconnected battery."
  },
  {
   "type": "experiment",
   "exp": "splitCoil",
   "section": "9.3",
   "kicker": "EXPERIMENT · AFTER Q3",
   "title": "Open the gap",
   "lockUntil": "q3",
   "notice": "Opening the coil leaves the emf unchanged; it removes the current, and with it the I²R heating.",
   "notes": "Toggle the gap. The voltage appears across the gap, just like an unconnected battery.",
   "id": "exp-splitCoil"
  },
  {
   "type": "grid",
   "id": "apps",
   "section": "9.3",
   "kicker": "9.3 · APPLICATIONS",
   "title": "Where Induced emf Is Used",
   "src": [
    30
   ],
   "notes": "Consider the three applications shown. In generators, mechanical rotation produces an induced voltage through motion in a magnetic field. In transformers, alternating current in one winding establishes a changing magnetic flux that induces voltage in another winding. In wireless charging, a transmitter coil creates a varying magnetic field that couples to a nearby receiver coil without a direct electrical connection. These applications share Faraday's law, although their geometries and energy conversion mechanisms differ. We now turn to the other major change needed in our static field equations: displacement current.",
   "cards": [
    {
     "head": "Generators",
     "img": "assets/img/92aea65373.png",
     "html": "Motional emf: a coil rotating in a magnetic field produces a voltage."
    },
    {
     "head": "Transformers",
     "img": "assets/img/dcb54e1bd2.png",
     "html": "Transformer emf: a shared core flux sets V₂/V₁ = N₂/N₁."
    },
    {
     "head": "Wireless charging",
     "img": "assets/img/ff0f7c6cac.png",
     "html": "An ac current in one coil induces an emf in a nearby coil, with no wires between them."
    }
   ]
  },
  {
   "section": "9.4",
   "kicker": "9.4 · DISPLACEMENT CURRENT",
   "title": "Ampère’s Law Fails for Time-Varying Fields",
   "badge": null,
   "figure": {
    "src": "assets/img/005c8c1de6.png",
    "alt": "Capacitor being charged, with magnetic field circling it",
    "caption": ""
   },
   "notes": "Start with the magnetostatic equation: the curl of H equals J. Take the divergence of both sides. The divergence of any sufficiently smooth curl is identically zero, which would require the divergence of J to be zero everywhere. But charge conservation tells us that the divergence of J equals minus the partial derivative of volume charge density with respect to time. If charge accumulates, that derivative need not vanish. A charging capacitor illustrates the problem, with charge accumulating on its plates. The static equation is therefore insufficient for general time-varying fields. Maxwell introduced an additional term to resolve this inconsistency.",
   "src": [
    31
   ],
   "steps": [
    {
     "text": "Static Ampère’s law",
     "eqs": [
      "\\nabla\\times\\mathbf{H}=\\mathbf{J}\\qquad(9.17)"
     ]
    },
    {
     "text": "The divergence of any curl is zero",
     "eqs": [
      "\\nabla\\cdot(\\nabla\\times\\mathbf{H})=0=\\nabla\\cdot\\mathbf{J}\\qquad(9.18)"
     ]
    },
    {
     "text": "But continuity of current requires While a capacitor charges, charge piles up on the plates: ∂ρ<sub>v</sub>/∂<i>t</i> ≠ 0.",
     "eqs": [
      "\\nabla\\cdot\\mathbf{J}=-\\frac{\\partial\\rho_v}{\\partial t}\\neq 0\\qquad(9.19)"
     ]
    },
    {
     "text": "Contradiction whenever charge density changes: eq. (9.17) must be modified",
     "eqs": []
    }
   ],
   "type": "content",
   "id": "s31"
  },
  {
   "section": "9.4",
   "kicker": "9.4 · DISPLACEMENT CURRENT",
   "title": "Maxwell’s Fix: Add a Displacement Current",
   "badge": null,
   "figure": null,
   "notes": "Maxwell's correction is called displacement current density, J sub d. Begin by adding it to the conduction current density in Ampere's law. Taking the divergence gives the condition that the divergence of J sub d must equal the time derivative of charge density. Gauss's law tells us that the divergence of D equals charge density. Therefore the partial time derivative of D is a natural correction consistent with charge conservation. The resulting law states that the curl of H equals J plus the partial derivative of D with respect to time. Displacement current is not necessarily a transport of free charge through a material. Its importance relative to conduction current depends on both frequency and material properties.",
   "src": [
    32
   ],
   "steps": [
    {
     "text": "Add an unknown current density",
     "eqs": [
      "\\nabla\\times\\mathbf{H}=\\mathbf{J}+\\mathbf{J}_d\\qquad(9.20)"
     ]
    },
    {
     "text": "Take the divergence and use Gauss’s law, ∇·D = ρ<sub>v</sub>",
     "eqs": [
      "\\nabla\\cdot\\mathbf{J}_d=-\\nabla\\cdot\\mathbf{J}=\\frac{\\partial\\rho_v}{\\partial t}=\\nabla\\cdot\\frac{\\partial\\mathbf{D}}{\\partial t}"
     ]
    },
    {
     "text": "Maxwell’s equation (Ampère–Maxwell)",
     "eqs": [
      "\\nabla\\times\\mathbf{H}=\\mathbf{J}+\\frac{\\partial\\mathbf{D}}{\\partial t}\\qquad(9.23)"
     ]
    }
   ],
   "type": "content",
   "cards": [
    {
     "head": "Displacement current density",
     "eq": "\\mathbf{J}_d=\\frac{\\partial\\mathbf{D}}{\\partial t}"
    },
    {
     "head": "Displacement current",
     "eq": "I_d=\\int_S\\frac{\\partial\\mathbf{D}}{\\partial t}\\cdot d\\mathbf{S}"
    }
   ],
   "callout": "Without J<sub>d</sub> there would be no electromagnetic waves: no radio, TV or Wi-Fi. At low frequencies J<sub>d</sub> is negligible; at radio frequencies it is comparable to J.",
   "id": "s32"
  },
  {
   "section": "9.4",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.4",
   "title": null,
   "badge": "EXAMPLE 9.4",
   "figure": {
    "src": "assets/img/005c8c1de6.png",
    "alt": "Displacement current flows between the plates.",
    "caption": "Displacement current flows between the plates."
   },
   "notes": "For this capacitor, neglect fringing and assume a uniform electric field. The field equals applied voltage divided by plate separation, and D equals epsilon times that field. Differentiate D with respect to time and multiply by plate area. This gives displacement current equal to capacitance times the voltage derivative. Convert five square centimetres to five times ten to the power of minus four square metres, and three millimetres to zero point zero zero three metres. With permittivity twice epsilon naught, capacitance is approximately two point nine five picofarads. Differentiating the applied voltage gives fifty thousand cosine of one thousand t. Multiplication gives approximately one hundred and forty-seven point four cosine of one thousand t nanoamperes. This is the same current supplied by the leads in the ideal model.",
   "src": [
    33
   ],
   "problem": "A parallel-plate capacitor with plate area 5 cm² and plate separation 3 mm has a voltage 50 sin 10<sup>3</sup><i>t</i> V applied to its plates. Calculate the displacement current, assuming ε = 2ε<sub>o</sub>.",
   "steps": [
    {
     "text": "Uniform field between the plates",
     "eqs": [
      "D=\\varepsilon E=\\varepsilon\\frac{V}{d}\\;\\Rightarrow\\;J_d=\\frac{\\partial D}{\\partial t}=\\frac{\\varepsilon}{d}\\frac{dV}{dt}"
     ]
    },
    {
     "text": "Multiply by the area: identical to the conduction current in the wires",
     "eqs": [
      "I_d=J_dS=\\frac{\\varepsilon S}{d}\\frac{dV}{dt}=C\\frac{dV}{dt}=I_c"
     ]
    },
    {
     "text": "Substitute numbers",
     "eqs": [
      "I_d=\\frac{2\\cdot10^{-9}}{36\\pi}\\cdot\\frac{5\\times10^{-4}}{3\\times10^{-3}}\\cdot 10^{3}\\times50\\cos10^{3}t=147.4\\cos10^{3}t\\ \\text{nA}"
     ]
    }
   ],
   "type": "content",
   "id": "s33"
  },
  {
   "type": "experiment",
   "exp": "capacitor",
   "section": "9.4",
   "kicker": "EXPERIMENT · DISPLACEMENT CURRENT",
   "title": "Current through a capacitor",
   "notice": "No charge crosses the gap, yet the displacement current between the plates exactly equals the conduction current in the wires.",
   "notes": "Default values reproduce Example 9.4. Raise ω and watch both currents grow together.",
   "id": "exp-capacitor"
  },
  {
   "type": "poll",
   "id": "q4",
   "qid": "q4",
   "section": "9.4",
   "kicker": "CONCEPT CHECK · DISPLACEMENT CURRENT",
   "label": "Q4 / 7",
   "lo": "LO 4",
   "src": [
    34,
    35
   ],
   "prompt": "In seawater (σ = 4 S/m, ε = 81ε<sub>o</sub>, μ = μ<sub>o</sub>), the ratio of conduction to displacement current density at 10 MHz is closest to:",
   "options": [
    {
     "k": "A",
     "html": "0.011"
    },
    {
     "k": "B",
     "html": "1.0"
    },
    {
     "k": "C",
     "html": "88.8"
    },
    {
     "k": "D",
     "html": "8.9 × 10<sup>3</sup>"
    }
   ],
   "correct": "C",
   "why": "σ/(ωε) = 4 / (2π × 10<sup>7</sup> × 81 × 8.854 × 10<sup>−12</sup>) ≈ 88.8. At 10 MHz seawater still behaves as a conductor.",
   "figure": null,
   "eq": null,
   "notes": "Now estimate the ratio for seawater at ten megahertz. Conductivity is four siemens per metre and permittivity is eighty-one times epsilon naught. Estimate the order of magnitude first, then calculate sigma divided by two pi times frequency times permittivity. Remember that ten megahertz equals ten million hertz. Pause the recording and choose the closest answer.",
   "notesReveal": "Option C is correct. Substitute four in the numerator. The denominator is two pi times ten to the power of seven, times eighty-one, times eight point eight five four times ten to the power of minus twelve. The ratio is approximately eighty-eight point eight. Conduction current density is therefore almost eighty-nine times the displacement current density at this frequency. Option A is approximately the reciprocal ratio. Equal magnitudes would occur near zero point nine gigahertz under the assumed material parameters. This demonstrates why frequency alone does not determine whether a material behaves mainly as a conductor or a dielectric."
  },
  {
   "type": "experiment",
   "exp": "lossTangent",
   "section": "9.4",
   "kicker": "EXPERIMENT · AFTER Q4",
   "title": "Conductor or dielectric?",
   "lockUntil": "q4",
   "notice": "The same material can be a conductor at low frequency and a dielectric at high frequency; σ/ωε = 1 marks the crossover.",
   "notes": "This supplies the graph referred to in Q4. Seawater crosses over near 0.9 GHz. Compare copper, soil and glass.",
   "id": "exp-lossTangent"
  },
  {
   "type": "maxwell",
   "id": "maxwell",
   "section": "9.5",
   "kicker": "9.5 · MAXWELL’S EQUATIONS",
   "title": "Maxwell’s Equations in Final Form",
   "src": [
    36
   ],
   "notes": "Here are the four Maxwell equations together. First, the divergence of D equals volume charge density; its integral form says that outward electric flux equals enclosed charge. Second, the divergence of B equals zero; net magnetic flux through any closed surface is zero. Third, the curl of E equals minus the partial time derivative of B; its integral form relates electric circulation to changing magnetic flux through a fixed surface. Fourth, the curl of H equals J plus the partial time derivative of D; magnetic circulation equals conduction plus displacement current through the spanning surface. The first two equations remain unchanged from statics. The last two are the coupled curl equations. A proposed field system must satisfy all four, along with applicable material relations and boundary conditions.",
   "rows": [
    {
     "law": "Gauss’s law",
     "icon": "assets/img/89049f5368.png",
     "point": "\\nabla\\cdot\\mathbf{D}=\\rho_v",
     "integral": "\\oint_S\\mathbf{D}\\cdot d\\mathbf{S}=\\int_v\\rho_v\\,dv"
    },
    {
     "law": "No isolated magnetic charge",
     "icon": "assets/img/c653b01d90.png",
     "point": "\\nabla\\cdot\\mathbf{B}=0",
     "integral": "\\oint_S\\mathbf{B}\\cdot d\\mathbf{S}=0"
    },
    {
     "law": "Faraday’s law",
     "icon": "assets/img/fd9fc24772.png",
     "point": "\\nabla\\times\\mathbf{E}=-\\frac{\\partial\\mathbf{B}}{\\partial t}",
     "integral": "\\oint_L\\mathbf{E}\\cdot d\\mathbf{l}=-\\frac{\\partial}{\\partial t}\\int_S\\mathbf{B}\\cdot d\\mathbf{S}",
     "hl": true
    },
    {
     "law": "Ampère’s circuit law",
     "icon": "assets/img/005c8c1de6.png",
     "point": "\\nabla\\times\\mathbf{H}=\\mathbf{J}+\\frac{\\partial\\mathbf{D}}{\\partial t}",
     "integral": "\\oint_L\\mathbf{H}\\cdot d\\mathbf{l}=\\int_S\\Big(\\mathbf{J}+\\frac{\\partial\\mathbf{D}}{\\partial t}\\Big)\\cdot d\\mathbf{S}",
     "hl": true
    }
   ],
   "callout": "Highlighted rows are the two curl equations that changed. Table 9.1."
  },
  {
   "id": "coupling",
   "section": "9.5",
   "kicker": "9.5 · MAXWELL’S EQUATIONS",
   "title": "Why the Two New Terms Matter",
   "src": [
    37
   ],
   "notes": "Look at the connection between changing magnetic and electric fields. Faraday's law links the curl of E to changing B. The Ampere-Maxwell law links the curl of H to changing D, even in a region without conduction current. These coupled equations admit travelling electromagnetic waves in free space. They describe a single electromagnetic disturbance rather than two independent fields repeatedly creating one another. Maxwell's theory predicted a wave speed matching the speed of light, and Hertz's experiments later demonstrated electromagnetic radiation. In the next chapter we will solve the coupled equations explicitly to determine wave propagation properties.",
   "loop": {
    "left": "\\nabla\\times\\mathbf{E}=-\\frac{\\partial\\mathbf{B}}{\\partial t}",
    "right": "\\nabla\\times\\mathbf{H}=\\mathbf{J}+\\frac{\\partial\\mathbf{D}}{\\partial t}",
    "top": "Changing B ⟶ Faraday",
    "bottom": "Ampère–Maxwell ⟵ Changing E"
   },
   "callout": "Each field regenerates the other, so the pair can leave its source and travel on its own: an electromagnetic wave. Maxwell predicted it; Hertz confirmed it in 1888.",
   "type": "content"
  },
  {
   "type": "experiment",
   "exp": "emWave",
   "section": "9.5",
   "kicker": "EXPERIMENT · ELECTROMAGNETIC WAVE",
   "title": "Remove a term and the wave dies",
   "notice": "Each curl equation needs its time-derivative term: delete either one and the fields can no longer regenerate each other.",
   "notes": "Toggle each term off in turn. This previews Chapter 10.",
   "id": "exp-emWave"
  },
  {
   "section": "9.5",
   "kicker": "9.5 · MAXWELL’S EQUATIONS",
   "title": "Equations That Go With Maxwell’s",
   "badge": null,
   "figure": null,
   "notes": "Three additional relationships complete many engineering field problems. First, the Lorentz force equals charge Q times the sum of E and the cross product of particle velocity u with B. This tells us how fields act on a charged particle. Second, the continuity equation expresses conservation of charge: the divergence of J equals minus the partial time derivative of volume charge density. It follows from the Ampere-Maxwell law and Gauss's law. Third, the constitutive equations relate D to E through epsilon, B to H through mu, and conduction J to E through sigma. These scalar proportionalities describe the assumed simple linear isotropic medium. They help us connect the four field equations to the physical material.",
   "src": [
    38
   ],
   "steps": [
    {
     "text": "Lorentz force (9.28) How the fields act on charges",
     "eqs": [
      "\\mathbf{F}=Q(\\mathbf{E}+\\mathbf{u}\\times\\mathbf{B})"
     ]
    },
    {
     "text": "Continuity (9.29) Implicit in Maxwell’s equations",
     "eqs": [
      "\\nabla\\cdot\\mathbf{J}=-\\frac{\\partial\\rho_v}{\\partial t}"
     ]
    },
    {
     "text": "Constitutive relations (9.30) Describe the medium (linear, isotropic, homogeneous)",
     "eqs": [
      "\\mathbf{D}=\\varepsilon\\mathbf{E}=\\varepsilon_o\\mathbf{E}+\\mathbf{P},\\quad \\mathbf{B}=\\mu\\mathbf{H}=\\mu_o(\\mathbf{H}+\\mathbf{M}),\\quad \\mathbf{J}=\\sigma\\mathbf{E}+\\rho_v\\mathbf{u}"
     ]
    }
   ],
   "type": "content",
   "id": "s38"
  },
  {
   "type": "bc",
   "id": "bc",
   "section": "9.5",
   "kicker": "9.5 · MAXWELL’S EQUATIONS",
   "title": "Boundary Conditions for Time-Varying Fields",
   "src": [
    39
   ],
   "notes": "At an interface, the tangential electric field is continuous under the usual finite-field assumptions. The jump in tangential H is determined by surface current density K. The jump in normal D equals surface charge density, rho sub s, and normal B is continuous. Use the normal direction specified in the equations when applying these conditions. For the usual perfect conductor model with no initial internal magnetic flux, the time-varying interior fields vanish, so tangential E and normal B vanish at the surface. Surface charge and current can still be present. At a perfect dielectric interface with no imposed free surface charge or current, set both surface-source terms to zero. Zero conductivity alone does not guarantee that there is no free surface charge.",
   "general": [
    "E_{1t}-E_{2t}=0",
    "H_{1t}-H_{2t}=K",
    "D_{1n}-D_{2n}=\\rho_s",
    "B_{1n}-B_{2n}=0"
   ],
   "conductor": [
    "\\mathbf{E}=0,\\quad\\mathbf{H}=0,\\quad\\mathbf{J}=0\\ \\text{inside}",
    "B_n=0,\\qquad E_t=0\\ \\text{at the surface}"
   ],
   "dielectric": "Eqs. (9.31) hold with <i>K</i> = 0 (and ρ<sub>s</sub> = 0)."
  },
  {
   "type": "poll",
   "id": "q5",
   "qid": "q5",
   "section": "9.5",
   "kicker": "REVIEW QUESTION · MAXWELL’S EQUATIONS",
   "label": "Q5 / 7",
   "lo": "LO 5",
   "src": [
    40,
    41
   ],
   "prompt": "Which of the following is not one of Maxwell’s equations for time-varying fields?",
   "options": [
    {
     "k": "A",
     "html": "∇·D = ρ<sub>v</sub>"
    },
    {
     "k": "B",
     "html": "∇·E = −∂B/∂<i>t</i>"
    },
    {
     "k": "C",
     "html": "∮<sub>S</sub> B·dS = 0"
    },
    {
     "k": "D",
     "html": "∮<sub>L</sub> H·dl = ∫<sub>S</sub> (σE + ε ∂E/∂<i>t</i>)·dS"
    }
   ],
   "correct": "B",
   "why": "Faraday’s law is a curl equation: ∇ × E = −∂B/∂<i>t</i>. Option D is the Ampère–Maxwell law with J = σE and D = εE.",
   "figure": null,
   "eq": null,
   "notes": "Test your knowledge of Maxwell's equations. Four expressions are shown, but one is not a valid equation for time-varying fields. Examine the mathematical operator as well as the quantities on each side. In particular, distinguish the divergence, which gives a scalar, from the curl, which gives a vector. Pause the recording and select the incorrect expression before continuing.",
   "notesReveal": "The answer is B. The negative partial time derivative of B is a vector, and it belongs on the right-hand side of Faraday's curl equation. The divergence of E is a scalar, so the displayed equality cannot be correct as a vector equation. Option A is Gauss's law, and option C expresses zero net magnetic flux through a closed surface. Option D is the integral Ampere-Maxwell law for a medium with conduction current sigma times E and electric flux density epsilon times E, assuming time-independent epsilon. Checking the mathematical type and dimensions of each term helps catch errors."
  },
  {
   "type": "exercise",
   "id": "ex3",
   "section": "9.5",
   "kicker": "EXERCISE · MAXWELL’S EQUATIONS (PRACTICE EXERCISE 9.4)",
   "badge": "EXERCISE 3",
   "src": [
    42
   ],
   "notes": "Try this exercise independently before studying the displayed solution. The electric field is twenty cosine of omega t minus fifty x, along positive y, in free space. Find displacement current density, magnetic field intensity and angular frequency. Pause now. First differentiate E with respect to time and multiply by epsilon naught. The result is minus twenty omega epsilon naught times sine of the phase, along y. Next calculate the curl of E. Its z component is positive one thousand times sine of the phase. Faraday's law gives the time derivative of H; integration gives a travelling-wave H along z with amplitude one thousand divided by mu naught omega, assuming no added static field. Apply Ampere-Maxwell next. The y component of the curl of H is minus fifty thousand divided by mu naught omega times sine of the phase. Equating it to displacement current gives omega squared equals two thousand five hundred divided by mu naught epsilon naught. Thus omega is fifty times the speed of light, approximately one point five times ten to the power of ten radians per second. The magnetic amplitude is about fifty-three point one milliamperes per metre. Both divergence equations also hold for these transverse travelling-wave fields.",
   "timer": 180,
   "problem": "In free space, E = 20 cos(<i>ωt</i> − 50<i>x</i>) a<sub>y</sub> V/m. Calculate (a) J<sub>d</sub>, (b) H, (c) <i>ω</i>.",
   "figure": {
    "src": "assets/img/fd9fc24772.png",
    "alt": "Faraday’s law links E to ∂B/∂t.",
    "caption": "Faraday’s law links E to ∂B/∂t."
   },
   "bullets": [
    "Differentiate E for J<sub>d</sub>.",
    "Use Faraday to find H.",
    "Use Ampère–Maxwell (J = 0) to fix ω."
   ],
   "bulletsHead": "Your turn",
   "numeric": [
    {
     "id": "a",
     "label": "(b) Amplitude of H",
     "unit": "mA/m",
     "answer": 53.1
    },
    {
     "id": "b",
     "label": "(c) Angular frequency ω",
     "unit": "×10¹⁰ rad/s",
     "answer": 1.5
    }
   ]
  },
  {
   "section": "9.5",
   "kicker": "EXERCISE · MAXWELL’S EQUATIONS (PRACTICE EXERCISE 9.4)",
   "title": null,
   "badge": "EXERCISE 3",
   "figure": {
    "src": "assets/img/fd9fc24772.png",
    "alt": "Faraday’s law links E to ∂B/∂t.",
    "caption": "Faraday’s law links E to ∂B/∂t."
   },
   "notes": "Try this exercise independently before studying the displayed solution. The electric field is twenty cosine of omega t minus fifty x, along positive y, in free space. Find displacement current density, magnetic field intensity and angular frequency. Pause now. First differentiate E with respect to time and multiply by epsilon naught. The result is minus twenty omega epsilon naught times sine of the phase, along y. Next calculate the curl of E. Its z component is positive one thousand times sine of the phase. Faraday's law gives the time derivative of H; integration gives a travelling-wave H along z with amplitude one thousand divided by mu naught omega, assuming no added static field. Apply Ampere-Maxwell next. The y component of the curl of H is minus fifty thousand divided by mu naught omega times sine of the phase. Equating it to displacement current gives omega squared equals two thousand five hundred divided by mu naught epsilon naught. Thus omega is fifty times the speed of light, approximately one point five times ten to the power of ten radians per second. The magnetic amplitude is about fifty-three point one milliamperes per metre. Both divergence equations also hold for these transverse travelling-wave fields.",
   "src": [
    42
   ],
   "subtitle": "Solution",
   "problem": "In free space, E = 20 cos(<i>ωt</i> − 50<i>x</i>) a<sub>y</sub> V/m. Calculate (a) J<sub>d</sub>, (b) H, (c) <i>ω</i>.",
   "steps": [
    {
     "text": "(a) Displacement current density",
     "eqs": [
      "\\mathbf{J}_d=\\varepsilon_o\\frac{\\partial\\mathbf{E}}{\\partial t}=-20\\omega\\varepsilon_o\\sin(\\omega t-50x)\\,\\mathbf{a}_y\\ \\text{A/m}^2"
     ]
    },
    {
     "text": "(b) Faraday: ∇×E = −μ<sub>o</sub> ∂H/∂t, then integrate in time",
     "eqs": [
      "\\nabla\\times\\mathbf{E}=1000\\sin(\\omega t-50x)\\,\\mathbf{a}_z\\;\\Rightarrow\\;\\mathbf{H}=\\frac{1000}{\\mu_o\\omega}\\cos(\\omega t-50x)\\,\\mathbf{a}_z"
     ]
    }
   ],
   "part": "1 of 2",
   "type": "content",
   "solutionOf": "ex3",
   "id": "s42"
  },
  {
   "section": "9.5",
   "kicker": "EXERCISE · MAXWELL’S EQUATIONS (PRACTICE EXERCISE 9.4)",
   "title": null,
   "badge": "EXERCISE 3",
   "figure": {
    "src": "assets/img/fd9fc24772.png",
    "alt": "Faraday’s law links E to ∂B/∂t.",
    "caption": "Faraday’s law links E to ∂B/∂t."
   },
   "notes": "(continued) Try this exercise independently before studying the displayed solution. The electric field is twenty cosine of omega t minus fifty x, along positive y, in free space. Find displacement current density, magnetic field intensity and angular frequency. Pause now. First differentiate E with respect to time and multiply by epsilon naught. The result is minus twenty omega epsilon naught times sine of the phase, along y. Next calculate the curl of E. Its z component is positive one thousand times sine of the phase. Faraday's law gives the time derivative of H; integration gives a travelling-wave H along z with amplitude one thousand divided by mu naught omega, assuming no added static field. Apply Ampere-Maxwell next. The y component of the curl of H is minus fifty thousand divided by mu naught omega times sine of the phase. Equating it to displacement current gives omega squared equals two thousand five hundred divided by mu naught epsilon naught. Thus omega is fifty times the speed of light, approximately one point five times ten to the power of ten radians per second. The magnetic amplitude is about fifty-three point one milliamperes per metre. Both divergence equations also hold for these transverse travelling-wave fields.",
   "src": [
    42
   ],
   "subtitle": "Solution",
   "problem": "In free space, E = 20 cos(<i>ωt</i> − 50<i>x</i>) a<sub>y</sub> V/m. Calculate (a) J<sub>d</sub>, (b) H, (c) <i>ω</i>.",
   "steps": [
    {
     "text": "(c) Ampère–Maxwell (J = 0): ∇×H = ε<sub>o</sub> ∂E/∂t fixes ω",
     "eqs": [
      "\\frac{50\\,000}{\\mu_o\\omega}=20\\omega\\varepsilon_o\\;\\Rightarrow\\;\\omega=50c=1.5\\times10^{10}\\ \\text{rad/s}"
     ]
    },
    {
     "text": "So H = 0.4ωε<sub>o</sub> cos(ωt − 50x) a<sub>z</sub> ≈ 53.1 cos(ωt − 50x) a<sub>z</sub> mA/m",
     "eqs": []
    }
   ],
   "part": "2 of 2",
   "stepStart": 2,
   "type": "content",
   "solutionOf": "ex3",
   "id": "s42-2"
  },
  {
   "section": "9.6",
   "kicker": "9.6 · TIME-VARYING POTENTIALS (BRIEF)",
   "title": "Potentials for Time-Varying Fields",
   "badge": null,
   "figure": null,
   "notes": "Here is a brief introduction to time-varying potentials. Since the divergence of B is zero, we can express B as the curl of the magnetic vector potential A. Substituting into Faraday's law leads to E equals minus the gradient of scalar potential V, minus the partial derivative of A with respect to time. The Lorenz condition relates the divergence of A to the time derivative of V and simplifies the potential equations in a simple homogeneous medium. The retarded potentials evaluate the source at an earlier time, t minus R divided by propagation speed. In free space that speed is the speed of light. This expresses finite propagation delay. The full derivation is beyond this brief overview.",
   "src": [
    43
   ],
   "steps": [
    {
     "text": "∇·B = 0 still holds, so B is still the curl of A",
     "eqs": [
      "\\mathbf{B}=\\nabla\\times\\mathbf{A}\\qquad(9.42)"
     ]
    },
    {
     "text": "Faraday’s law adds a term to E",
     "eqs": [
      "\\mathbf{E}=-\\nabla V-\\frac{\\partial\\mathbf{A}}{\\partial t}\\qquad(9.45)"
     ]
    }
   ],
   "part": "1 of 2",
   "type": "content",
   "id": "s43"
  },
  {
   "section": "9.6",
   "kicker": "9.6 · TIME-VARYING POTENTIALS (BRIEF)",
   "title": "Potentials for Time-Varying Fields",
   "badge": null,
   "figure": null,
   "notes": "(continued) Here is a brief introduction to time-varying potentials. Since the divergence of B is zero, we can express B as the curl of the magnetic vector potential A. Substituting into Faraday's law leads to E equals minus the gradient of scalar potential V, minus the partial derivative of A with respect to time. The Lorenz condition relates the divergence of A to the time derivative of V and simplifies the potential equations in a simple homogeneous medium. The retarded potentials evaluate the source at an earlier time, t minus R divided by propagation speed. In free space that speed is the speed of light. This expresses finite propagation delay. The full derivation is beyond this brief overview.",
   "src": [
    43
   ],
   "steps": [
    {
     "text": "Lorenz condition couples V and A",
     "eqs": [
      "\\nabla\\cdot\\mathbf{A}=-\\mu\\varepsilon\\frac{\\partial V}{\\partial t}\\qquad(9.50)"
     ]
    },
    {
     "text": "Retarded potentials, with t′ = t − R/u",
     "eqs": [
      "V=\\int_v\\frac{[\\rho_v]\\,dv}{4\\pi\\varepsilon R},\\qquad \\mathbf{A}=\\int_v\\frac{\\mu[\\mathbf{J}]\\,dv}{4\\pi R}"
     ]
    }
   ],
   "part": "2 of 2",
   "stepStart": 2,
   "type": "content",
   "callout": "<b>Why “retarded”?</b> The potential at distance <i>R</i> reflects the source at the earlier time <i>t</i> − <i>R</i>/<i>u</i>. Effects travel at <i>u</i> = 1/√(με); in free space <i>u</i> = <i>c</i>.<br><span class=\"soft\">Enrichment (†). With the Lorenz condition, <i>V</i> and A satisfy wave equations (Chapter 10).</span>",
   "id": "s43-2"
  },
  {
   "type": "experiment",
   "exp": "retarded",
   "section": "9.6",
   "kicker": "EXPERIMENT · RETARDED POTENTIAL",
   "title": "News travels at speed u",
   "notice": "The observer responds R/u later than the source: move it further away, or slow the medium, and the delay grows.",
   "notes": "Enrichment only. Use it to motivate the wave equations of Chapter 10.",
   "id": "exp-retarded"
  },
  {
   "section": "9.7",
   "kicker": "9.7 · TIME-HARMONIC FIELDS",
   "title": "Phasors: A Quick Review",
   "badge": null,
   "figure": {
    "src": "assets/img/81440d0df7.png",
    "alt": "Figure 9.12 — The phasor z = x + jy = r∠φ.",
    "caption": "Figure 9.12 — The phasor z = x + jy = r∠φ."
   },
   "notes": "Phasors simplify the analysis of sinusoidal fields. Recall the complex plane shown here: the horizontal coordinate is x, the vertical coordinate is y, and j is the imaginary unit. A complex number can be written as x plus j y, as magnitude r at phase phi, or as r times the exponential of j phi. Its magnitude is the square root of x squared plus y squared. Determine the phase using the correct quadrant, for example with a two-argument arctangent. Addition and subtraction are easiest in rectangular form; multiplication and division are often easiest in polar form. These same tools apply to each component of a vector phasor.",
   "src": [
    44
   ],
   "steps": [
    {
     "text": "Rectangular, polar and exponential forms",
     "eqs": [
      "z=x+jy=r\\angle\\phi=re^{j\\phi}=r(\\cos\\phi+j\\sin\\phi)"
     ]
    },
    {
     "text": "Magnitude and phase",
     "eqs": [
      "r=|z|=\\sqrt{x^2+y^2},\\qquad \\phi=\\tan^{-1}\\frac{y}{x}"
     ]
    },
    {
     "text": "Add and subtract in rectangular form; multiply and divide in polar form",
     "eqs": [
      "z_1z_2=r_1r_2\\angle(\\phi_1+\\phi_2),\\qquad \\frac{z_1}{z_2}=\\frac{r_1}{r_2}\\angle(\\phi_1-\\phi_2)"
     ]
    }
   ],
   "type": "content",
   "id": "s44"
  },
  {
   "id": "inst-phasor",
   "section": "9.7",
   "kicker": "9.7 · TIME-HARMONIC FIELDS",
   "title": "Instantaneous Form and Phasor Form",
   "src": [
    45
   ],
   "notes": "The rotating arrow illustrates a sinusoidal quantity. With our positive exponential convention, the instantaneous field A is the real part of phasor A sub s multiplied by the exponential of j omega t. The phasor retains amplitude, phase and any spatial dependence, but not the common time factor. Differentiating the exponential with respect to time multiplies it by j omega. Thus a time derivative becomes multiplication by j omega, and a time integral of the harmonic component becomes division by j omega for nonzero frequency. Any separate constant component must be handled separately. To recover the physical field, restore the time factor and take the real part. Use the same reference convention consistently.",
   "figure": {
    "src": "assets/img/f88cc75aa6.png",
    "alt": "Rotating phasor whose real-axis projection traces a cosine in time",
    "caption": ""
   },
   "wideFigure": true,
   "cards": [
    {
     "head": "Phasor ⟶ time  (9.67)",
     "eq": "\\mathbf{A}(x,y,z,t)=\\mathrm{Re}\\{\\mathbf{A}_s(x,y,z)\\,e^{j\\omega t}\\}"
    },
    {
     "head": "Time derivative  (9.71)",
     "eq": "\\frac{\\partial\\mathbf{A}}{\\partial t}\\;\\rightarrow\\;j\\omega\\mathbf{A}_s"
    },
    {
     "head": "Time integral  (9.72)",
     "eq": "\\int\\mathbf{A}\\,dt\\;\\rightarrow\\;\\frac{\\mathbf{A}_s}{j\\omega}"
    }
   ],
   "type": "content"
  },
  {
   "type": "experiment",
   "exp": "phasor",
   "section": "9.7",
   "kicker": "EXPERIMENT · PHASORS",
   "title": "Rotating phasor",
   "notice": "Multiplying by jω rotates the phasor by +90° and scales it by ω: that is exactly what d/dt does to a sinusoid.",
   "notes": "Press × jω and compare with the derivative of the waveform. Then ÷ jω for the integral.",
   "id": "exp-phasor"
  },
  {
   "type": "maxwell",
   "id": "maxwell-phasor",
   "section": "9.7",
   "kicker": "9.7 · TIME-HARMONIC FIELDS",
   "title": "Maxwell’s Equations in Phasor Form",
   "src": [
    46
   ],
   "notes": "Apply that rule to Maxwell's equations. In each field, replace the time dependence by the common exponential of j omega t. Spatial derivatives still act on the phasors, while each time derivative contributes j omega. The two divergence equations keep their form. The curl of E sub s equals minus j omega B sub s. The curl of H sub s equals J sub s plus j omega D sub s. In the integral forms, the same replacements apply to the time derivative of the flux through fixed surfaces. The common exponential cancels from the complex equations. Solve the resulting spatial problem, then recover the instantaneous fields. Choosing the negative exponential convention instead reverses the signs of the time-derivative factors.",
   "rows": [
    {
     "law": "Gauss’s law",
     "icon": "assets/img/89049f5368.png",
     "point": "\\nabla\\cdot\\mathbf{D}_s=\\rho_{vs}",
     "integral": "\\oint\\mathbf{D}_s\\cdot d\\mathbf{S}=\\int\\rho_{vs}\\,dv"
    },
    {
     "law": "No isolated magnetic charge",
     "icon": "assets/img/c653b01d90.png",
     "point": "\\nabla\\cdot\\mathbf{B}_s=0",
     "integral": "\\oint\\mathbf{B}_s\\cdot d\\mathbf{S}=0"
    },
    {
     "law": "Faraday’s law",
     "icon": "assets/img/fd9fc24772.png",
     "point": "\\nabla\\times\\mathbf{E}_s=-j\\omega\\mathbf{B}_s",
     "integral": "\\oint\\mathbf{E}_s\\cdot d\\mathbf{l}=-j\\omega\\int\\mathbf{B}_s\\cdot d\\mathbf{S}"
    },
    {
     "law": "Ampère’s circuit law",
     "icon": "assets/img/005c8c1de6.png",
     "point": "\\nabla\\times\\mathbf{H}_s=\\mathbf{J}_s+j\\omega\\mathbf{D}_s",
     "integral": "\\oint\\mathbf{H}_s\\cdot d\\mathbf{l}=\\int(\\mathbf{J}_s+j\\omega\\mathbf{D}_s)\\cdot d\\mathbf{S}"
    }
   ],
   "side": "∂/∂<i>t</i> ⟶ <i>jω</i><br><span class=\"soft\">The factor <i>e</i><sup>jωt</sup> is common to every term, so it cancels. Time factor <i>e</i><sup>jωt</sup> assumed (Table 9.2).</span>",
   "callout": "The equations become time-independent: solve for the phasors, then restore <i>e</i><sup>jωt</sup> at the end."
  },
  {
   "section": "9.7",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.6",
   "title": null,
   "badge": "EXAMPLE 9.6",
   "figure": null,
   "notes": "Example nine point six asks us to convert in both directions. The first field has amplitude ten, angular frequency ten to the power of eight, spatial phase minus ten x, and an extra phase of sixty degrees. Remove the common time factor to obtain ten times the exponential of j times the quantity minus ten x plus pi over three, along z. For B sub s, twenty divided by j equals minus j twenty, or twenty at phase minus ninety degrees. Restore the exponential of j omega t and take the real part: the x component becomes twenty sine omega t. The y component becomes ten cosine of omega t plus two pi x over three. Keep the two vector components separate. Notice that the spatial phases remain in the phasor.",
   "src": [
    47
   ],
   "problem": "Given A = 10 cos(10<sup>8</sup><i>t</i> − 10<i>x</i> + 60°) a<sub>z</sub> and B<sub>s</sub> = (20/<i>j</i>) a<sub>x</sub> + 10<i>e</i><sup>j2πx/3</sup> a<sub>y</sub>, express A in phasor form and B<sub>s</sub> in instantaneous form.",
   "steps": [
    {
     "text": "Write A as the real part of a complex exponential (ω = 10⁸) and drop e<sup>jωt</sup>",
     "eqs": [
      "\\mathbf{A}=\\mathrm{Re}\\left[10e^{j(\\omega t-10x+60^\\circ)}\\mathbf{a}_z\\right]\\;\\Rightarrow\\;\\mathbf{A}_s=10e^{j(60^\\circ-10x)}\\mathbf{a}_z"
     ]
    },
    {
     "text": "Use 1/j = −j = e<sup>−jπ/2</sup>",
     "eqs": [
      "\\mathbf{B}_s=20e^{-j\\pi/2}\\mathbf{a}_x+10e^{j2\\pi x/3}\\mathbf{a}_y"
     ]
    },
    {
     "text": "Multiply by e<sup>jωt</sup> and take the real part",
     "eqs": [
      "\\mathbf{B}=20\\cos(\\omega t-\\pi/2)\\,\\mathbf{a}_x+10\\cos\\!\\left(\\omega t+\\frac{2\\pi x}{3}\\right)\\mathbf{a}_y=20\\sin\\omega t\\,\\mathbf{a}_x+10\\cos\\!\\left(\\omega t+\\frac{2\\pi x}{3}\\right)\\mathbf{a}_y"
     ]
    }
   ],
   "type": "content",
   "id": "s47"
  },
  {
   "id": "ex97a",
   "section": "9.7",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.7",
   "badge": "EXAMPLE 9.7",
   "problem": "In free space E = (50/ρ) cos(10<sup>6</sup><i>t</i> + β<i>z</i>) a<sub>φ</sub> V/m and H = (<i>H</i><sub>o</sub>/ρ) cos(10<sup>6</sup><i>t</i> + β<i>z</i>) a<sub>ρ</sub> A/m. Express these in phasor form and find <i>H</i><sub>o</sub> and β so that the fields satisfy Maxwell’s equations.",
   "src": [
    48
   ],
   "notes": "In example nine point seven, both fields share the phase one million t plus beta z. Write their phasors by removing the common time factor. Away from the axis, the divergences vanish: the azimuthal electric component is independent of phi, and rho times the radial magnetic component is independent of rho. Apply the cylindrical curl formulas. Ampere-Maxwell gives H naught times beta equals fifty omega epsilon naught. Faraday gives H naught divided by beta equals fifty divided by omega mu naught. Multiply these relations to eliminate beta. H naught is plus or minus fifty times the square root of epsilon naught over mu naught, approximately plus or minus zero point one three two six. Divide the relations to eliminate H naught. Beta is plus or minus omega over the speed of light, about three point three three times ten to the power of minus three radians per metre. The signs must match. The fields are singular on the axis, so the result applies in the source-free region away from rho equals zero.",
   "part": "1 of 2",
   "steps": [
    {
     "text": "Phasors (ω = 10⁶)",
     "eqs": [
      "\\mathbf{E}_s=\\frac{50}{\\rho}e^{j\\beta z}\\mathbf{a}_\\phi,\\qquad \\mathbf{H}_s=\\frac{H_o}{\\rho}e^{j\\beta z}\\mathbf{a}_\\rho"
     ]
    },
    {
     "text": "Divergence equations are satisfied",
     "eqs": [
      "\\nabla\\cdot\\mathbf{E}_s=\\frac{1}{\\rho}\\frac{\\partial E_{\\phi s}}{\\partial\\phi}=0,\\qquad \\nabla\\cdot\\mathbf{H}_s=\\frac{1}{\\rho}\\frac{\\partial(\\rho H_{\\rho s})}{\\partial\\rho}=0"
     ]
    },
    {
     "text": "Ampère:  ∇×H<sub>s</sub> = jωε<sub>o</sub> E<sub>s</sub>",
     "eqs": [
      "\\frac{jH_o\\beta}{\\rho}e^{j\\beta z}\\mathbf{a}_\\phi=j\\omega\\varepsilon_o\\frac{50}{\\rho}e^{j\\beta z}\\mathbf{a}_\\phi\\;\\Rightarrow\\;H_o\\beta=50\\,\\omega\\varepsilon_o"
     ]
    }
   ],
   "type": "content"
  },
  {
   "id": "ex97b",
   "section": "9.7",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.7",
   "badge": "EXAMPLE 9.7",
   "problem": "In free space E = (50/ρ) cos(10<sup>6</sup><i>t</i> + β<i>z</i>) a<sub>φ</sub> V/m and H = (<i>H</i><sub>o</sub>/ρ) cos(10<sup>6</sup><i>t</i> + β<i>z</i>) a<sub>ρ</sub> A/m. Express these in phasor form and find <i>H</i><sub>o</sub> and β so that the fields satisfy Maxwell’s equations.",
   "src": [
    48
   ],
   "notes": "(continued) In example nine point seven, both fields share the phase one million t plus beta z. Write their phasors by removing the common time factor. Away from the axis, the divergences vanish: the azimuthal electric component is independent of phi, and rho times the radial magnetic component is independent of rho. Apply the cylindrical curl formulas. Ampere-Maxwell gives H naught times beta equals fifty omega epsilon naught. Faraday gives H naught divided by beta equals fifty divided by omega mu naught. Multiply these relations to eliminate beta. H naught is plus or minus fifty times the square root of epsilon naught over mu naught, approximately plus or minus zero point one three two six. Divide the relations to eliminate H naught. Beta is plus or minus omega over the speed of light, about three point three three times ten to the power of minus three radians per metre. The signs must match. The fields are singular on the axis, so the result applies in the source-free region away from rho equals zero.",
   "part": "2 of 2",
   "stepStart": 3,
   "steps": [
    {
     "text": "Faraday:  ∇×E<sub>s</sub> = −jωμ<sub>o</sub> H<sub>s</sub>",
     "eqs": [
      "-j\\beta\\frac{50}{\\rho}e^{j\\beta z}\\mathbf{a}_\\rho=-j\\omega\\mu_o\\frac{H_o}{\\rho}e^{j\\beta z}\\mathbf{a}_\\rho\\;\\Rightarrow\\;\\frac{H_o}{\\beta}=\\frac{50}{\\omega\\mu_o}"
     ]
    },
    {
     "text": "Multiply the two results, and divide them",
     "eqs": [
      "H_o^2=50^2\\frac{\\varepsilon_o}{\\mu_o}",
      "\\beta^2=\\omega^2\\mu_o\\varepsilon_o"
     ]
    },
    {
     "text": "Result (same sign for both, since <i>H</i><sub>o</sub>β &gt; 0)",
     "eqs": [
      "H_o=\\pm0.1326",
      "\\beta=\\pm\\frac{\\omega}{c}=\\pm3.33\\times10^{-3}\\ \\text{rad/m}"
     ]
    }
   ],
   "type": "content"
  },
  {
   "section": "9.7",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.8 (PHASOR METHOD)",
   "title": null,
   "badge": "EXAMPLE 9.8",
   "figure": null,
   "notes": "Example nine point eight uses a sine reference. We can use the imaginary part consistently, so E sub s equals twenty times the exponential of minus j beta z along y. The medium has zero conductivity, permeability mu naught and permittivity four epsilon naught. Apply Faraday's law to obtain H sub s along negative x with coefficient twenty beta divided by omega mu naught. Substitute into Ampere-Maxwell. The resulting condition is beta squared equals omega squared mu epsilon. Choosing the positive beta branch for propagation along positive z gives two thirds radians per metre. Substitute this into H sub s, restore the time factor and take its imaginary part. The magnetic field is minus one over three pi times sine of ten to the power of eight t minus two thirds z, along x, in amperes per metre. The negative beta branch is also mathematically valid for propagation in the opposite direction in this ordinary medium.",
   "src": [
    49
   ],
   "problem": "In a medium with σ = 0, μ = μ<sub>o</sub>, ε = 4ε<sub>o</sub>, the field is E = 20 sin(10<sup>8</sup><i>t</i> − β<i>z</i>) a<sub>y</sub> V/m. Calculate β and H.",
   "steps": [
    {
     "text": "E is given as a sine, so use the imaginary part:  E = Im(E<sub>s</sub> e<sup>jωt</sup>), ω = 10⁸",
     "eqs": [
      "\\mathbf{E}_s=20e^{-j\\beta z}\\mathbf{a}_y"
     ]
    },
    {
     "text": "Faraday:  ∇×E<sub>s</sub> = −jωμH<sub>s</sub>",
     "eqs": [
      "\\mathbf{H}_s=\\frac{\\nabla\\times\\mathbf{E}_s}{-j\\omega\\mu}=\\frac{1}{-j\\omega\\mu}\\left(-\\frac{\\partial E_{ys}}{\\partial z}\\right)\\mathbf{a}_x=-\\frac{20\\beta}{\\omega\\mu}e^{-j\\beta z}\\mathbf{a}_x"
     ]
    }
   ],
   "part": "1 of 2",
   "type": "content",
   "id": "s49"
  },
  {
   "section": "9.7",
   "kicker": "WORKED EXAMPLE · TEXTBOOK EXAMPLE 9.8 (PHASOR METHOD)",
   "title": null,
   "badge": "EXAMPLE 9.8",
   "figure": null,
   "notes": "(continued) Example nine point eight uses a sine reference. We can use the imaginary part consistently, so E sub s equals twenty times the exponential of minus j beta z along y. The medium has zero conductivity, permeability mu naught and permittivity four epsilon naught. Apply Faraday's law to obtain H sub s along negative x with coefficient twenty beta divided by omega mu naught. Substitute into Ampere-Maxwell. The resulting condition is beta squared equals omega squared mu epsilon. Choosing the positive beta branch for propagation along positive z gives two thirds radians per metre. Substitute this into H sub s, restore the time factor and take its imaginary part. The magnetic field is minus one over three pi times sine of ten to the power of eight t minus two thirds z, along x, in amperes per metre. The negative beta branch is also mathematically valid for propagation in the opposite direction in this ordinary medium.",
   "src": [
    49
   ],
   "problem": "In a medium with σ = 0, μ = μ<sub>o</sub>, ε = 4ε<sub>o</sub>, the field is E = 20 sin(10<sup>8</sup><i>t</i> − β<i>z</i>) a<sub>y</sub> V/m. Calculate β and H.",
   "steps": [
    {
     "text": "Ampère (σ = 0):  ∇×H<sub>s</sub> = jωεE<sub>s</sub> must return the given E<sub>s</sub>",
     "eqs": [
      "\\mathbf{E}_s=\\frac{\\nabla\\times\\mathbf{H}_s}{j\\omega\\varepsilon}=\\frac{20\\beta^2}{\\omega^2\\mu\\varepsilon}e^{-j\\beta z}\\mathbf{a}_y\\;\\Rightarrow\\;\\beta=\\omega\\sqrt{\\mu\\varepsilon}=\\frac{10^8(2)}{3\\times10^8}"
     ]
    },
    {
     "text": "Result",
     "eqs": [
      "\\beta=\\frac{2}{3}\\ \\text{rad/m},\\qquad \\mathbf{H}=-\\frac{1}{3\\pi}\\sin\\!\\left(10^{8}t-\\frac{2z}{3}\\right)\\mathbf{a}_x\\ \\text{A/m}"
     ]
    }
   ],
   "part": "2 of 2",
   "stepStart": 2,
   "type": "content",
   "id": "s49-2"
  },
  {
   "type": "poll",
   "id": "q6",
   "qid": "q6",
   "section": "9.7",
   "kicker": "CONCEPT CHECK · PHASORS",
   "label": "Q6 / 7",
   "lo": "LO 6",
   "src": [
    50,
    51
   ],
   "prompt": "Which statement is not true of a phasor?",
   "options": [
    {
     "k": "A",
     "html": "It is a complex quantity"
    },
    {
     "k": "B",
     "html": "It may be a scalar or a vector"
    },
    {
     "k": "C",
     "html": "A phasor <i>V</i><sub>s</sub> may be written <i>V</i><sub>o</sub>∠θ or <i>V</i><sub>o</sub><i>e</i><sup>jθ</sup>"
    },
    {
     "k": "D",
     "html": "It is a time-dependent quantity"
    }
   ],
   "correct": "D",
   "why": "A phasor depends on position only. All time dependence sits in the factor <i>e</i><sup>jωt</sup>, which we suppress and restore at the end.",
   "figure": null,
   "eq": null,
   "notes": "Which statement about a phasor is not true? Consider whether a phasor can be complex, whether it may represent a scalar or vector, how its magnitude and phase can be written, and whether it depends on time. Pause the recording and select the statement that conflicts with our definition.",
   "notesReveal": "The answer is D. A phasor is time independent under the steady sinusoidal convention. It can represent a scalar or a vector, and its complex value stores magnitude and phase. All explicit sinusoidal time dependence is in the common exponential factor that we suppress during calculation. A field phasor may still depend on position, so time independent does not mean spatially constant. Restore the time factor and take the appropriate real or imaginary part to obtain the physical field."
  },
  {
   "type": "poll",
   "id": "q7",
   "qid": "q7",
   "section": "9.7",
   "kicker": "REVIEW QUESTION · PHASORS",
   "label": "Q7 / 7",
   "lo": "LO 6",
   "src": [
    52,
    53
   ],
   "prompt": "If E<sub>s</sub> = 10<i>e</i><sup>j4x</sup> a<sub>y</sub>, which of these is not a correct representation of E?",
   "options": [
    {
     "k": "A",
     "html": "10 cos(<i>ωt</i> + <i>j</i>4<i>x</i>) a<sub>y</sub>"
    },
    {
     "k": "B",
     "html": "Re(E<sub>s</sub> <i>e</i><sup>jωt</sup>)"
    },
    {
     "k": "C",
     "html": "Re(E<sub>s</sub> <i>e</i><sup>−jωt</sup>)"
    },
    {
     "k": "D",
     "html": "Im(E<sub>s</sub> <i>e</i><sup>jωt</sup>)"
    }
   ],
   "correct": "A",
   "why": "A cannot be a physical field: <i>j</i> inside the cosine makes it complex. With our convention, E = Re(E<sub>s</sub><i>e</i><sup>jωt</sup>) = 10 cos(ωt + 4x) a<sub>y</sub> (B). D is the same field read with a sine reference. C applies the <i>e</i><sup>−jωt</sup> convention to a phasor written for <i>e</i><sup>+jωt</sup>, giving 10 cos(ωt − 4x) a<sub>y</sub>: the wave travels the opposite way. Pick one convention and keep it.",
   "figure": null,
   "eq": null,
   "notes": "For the final question, the electric field phasor is ten times the exponential of j four x along y. Examine the four proposed instantaneous representations. First use our established real-part, positive-time-exponential convention. Then consider whether changing the convention without changing the phasor would describe the same physical field. Pause and compare the options. Only one option fails to be a real field at all.",
   "notesReveal": "The answer is A. A complex phase inside the cosine cannot be a real physical field. With our established convention, the instantaneous field is the real part of E sub s times e to the j omega t, which is ten cosine of omega t plus four x along y: option B, a wave travelling in the negative x direction. Option D reads the same phasor with a sine reference: the time phase differs, but it is a legitimate convention. Option C is the trap. It applies the e to the minus j omega t convention to a phasor written for e to the plus j omega t. The result is ten cosine of omega t minus four x, a wave travelling in the positive x direction: a different physical field. The lesson is to choose one convention and use it consistently. A is the only option that is not a real field at all."
  },
  {
   "type": "experiment",
   "exp": "phasorConv",
   "section": "9.7",
   "kicker": "EXPERIMENT · AFTER Q7",
   "title": "Same phasor, different conventions",
   "lockUntil": "q7",
   "notice": "Re(E<sub>s</sub><i>e</i><sup>jωt</sup>) travels towards −x; applying <i>e</i><sup>−jωt</sup> to the same phasor sends the wave towards +x.",
   "notes": "Switch between the four representations of Q7 and watch the direction of travel.",
   "id": "exp-phasorConv"
  },
  {
   "type": "takeaways",
   "id": "takeaways",
   "section": "end",
   "kicker": "CHAPTER 9",
   "title": "Chapter 9 — Key Takeaways",
   "src": [
    54
   ],
   "notes": "Let us bring the chapter together. Faraday's law relates induced E M F to changing flux linkage, with Lenz's law determining the sign. A changing field produces transformer E M F, while motion produces the cross-product contribution. Maxwell's displacement current is the partial time derivative of D, and it extends Ampere's law consistently with charge conservation. The four equations describe electric and magnetic fields together. For sinusoidal fields, phasors replace time differentiation with multiplication by j omega under our chosen convention. Before moving on, practise identifying the appropriate mechanism, checking signs and units, and verifying proposed fields against the equations. Next we will use these relationships to study electromagnetic wave propagation.",
   "bullets": [
    "Faraday: <i>V</i><sub>emf</sub> = −<i>N</i> dΨ/d<i>t</i>; the minus sign is Lenz’s law.",
    "Transformer emf: −∫ ∂B/∂<i>t</i>·dS, giving ∇ × E = −∂B/∂<i>t</i>.",
    "Motional emf: ∮(u × B)·dl; for a rod ⊥ B, <i>V</i> = <i>uBℓ</i>.",
    "Displacement current: J<sub>d</sub> = ∂D/∂<i>t</i>, giving ∇ × H = J + ∂D/∂<i>t</i>.",
    "Maxwell’s equations: a valid field must satisfy all four.",
    "Phasors: A = Re(A<sub>s</sub><i>e</i><sup>jωt</sup>) and ∂/∂<i>t</i> → <i>jω</i>."
   ],
   "icons": [
    [
     "assets/img/89049f5368.png",
     "Gauss"
    ],
    [
     "assets/img/c653b01d90.png",
     "No monopoles"
    ],
    [
     "assets/img/fd9fc24772.png",
     "Faraday"
    ],
    [
     "assets/img/005c8c1de6.png",
     "Ampère–Maxwell"
    ]
   ],
   "callout": "Next: Chapter 10 — Electromagnetic wave propagation: solving Maxwell’s equations for waves."
  },
  {
   "type": "summary",
   "id": "summary",
   "section": "end",
   "kicker": "CONCEPT CHECKS & REVIEW QUESTIONS",
   "title": "Answer Key and Class Results",
   "src": [
    55
   ],
   "notes": "Use this answer key to review your progress across the six learning outcomes. Revisit any question you answered incorrectly, and write down the principle that explains the result. For question seven, remember why option C reverses the direction of travel: keep one phasor convention throughout. If you can solve the induction and displacement-current examples and explain the four Maxwell equations without simply memorising them, you are well prepared for the next chapter. Thank you for studying this lecture.",
   "los": {
    "LO 1": "Faraday & Lenz",
    "LO 2": "Transformer emf",
    "LO 3": "Motional emf",
    "LO 4": "Displacement current",
    "LO 5": "Maxwell’s equations",
    "LO 6": "Phasors"
   }
  }
 ]
};
