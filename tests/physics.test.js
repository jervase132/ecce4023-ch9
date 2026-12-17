// Unit tests: every formula used in the experiments against the deck's worked numbers.
// Run:  node tests/physics.test.js
const PH = require('../js/physics.js');
let pass = 0, fail = 0;
function near(name, got, want, rel = 5e-4) {
  const ok = Math.abs(got - want) <= rel * Math.max(1e-30, Math.abs(want));
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(48)} got ${(+got.toPrecision(6))}  want ${want}`);
  ok ? pass++ : fail++;
}
const deg = Math.PI / 180;

// Q1 (slide 9/10): −1 V at t = 2 s
near('Q1  V(2 s), N = 100', PH.q1Emf(100, 2), -1);
// Example 9.1
near('Ex 9.1(a) amplitude 19.2 V', PH.ex91.a(Math.PI / 2 / 1e6), 19.2);
near('Ex 9.1(b) −4.8 mV', PH.ex91.b(), -4.8e-3);
for (const [t, y] of [[1.3e-6, 0.2], [4.1e-6, 0.7], [2.2e-6, 1.1]])
  near(`Ex 9.1(c) corrected +480 form (t=${t}, y=${y})`, PH.ex91.cSimplified(t, y), PH.ex91.cTrans(t, y), 1e-9);
{ // Method 2 (−dΨ/dt) equals Method 1 (transformer + motional) with y = 20 t
  const t = 3.7e-6, h = 1e-12, num = -(PH.ex91.psi(t + h) - PH.ex91.psi(t - h)) / (2 * h);
  near('Ex 9.1(c) Method 2 = Method 1', num, PH.ex91.cTrans(t, 20 * t) + PH.ex91.cMot(t, 20 * t), 1e-3);
}
// Exercise 1 (slides 23/24)
const r = PH.rod({ B: 0.5, l: 0.1, u: 8, R: 20 });
near('Ex 1(a) V = 0.4 V', r.V, 0.4); near('Ex 1(b) I = 20 mA', r.I, 0.02); near('Ex 1(c) F = 1 mN', r.F, 1e-3); near('Ex 1(d) P = 8 mW', r.P, 8e-3); near('Ex 1 check F·u = I²R', r.Pmech, r.P, 1e-12);
// Example 9.2
near('Ex 9.2(a) V(1 ms) = 5.825 mV', PH.rotLoop({}, 1e-3).V, 5.825e-3, 2e-4);
near('Ex 9.2(b) i(3 ms) = 0.1525 A', PH.rotLoop({}, 3e-3).i, 0.1525, 2e-4);
{ const a = PH.rotLoop({ timeVarying: true }, 2.3e-3), w = 100 * Math.PI; near('Q2 both terms: total = −B0Aω cos 2ωt', a.V, -0.05 * 1.2e-3 * w * Math.cos(2 * w * 2.3e-3), 1e-9); }
// Exercise 2
near('Ex 2  V2 = 72 V', PH.transformer({ N1: 500, N2: 300, V1: 120, f: 60, A: 4e-4 }).V2, 72);
// Example 9.4
near('Ex 9.4 Id amplitude = 147.4 nA', PH.capacitor({ S: 5e-4, d: 3e-3, er: 2, V0: 50, w: 1e3 }).Id, 147.4e-9, 5e-4);
// Q4
near('Q4  σ/ωε (seawater, 10 MHz) = 88.8', PH.lossRatio(4, 81, 1e7), 88.8, 1e-3);
near('Q4  crossover ≈ 0.888 GHz', PH.crossover(4, 81), 0.8877e9, 1e-3);
// Exercise 3
near('Ex 3  ω = 1.5 × 10¹⁰ rad/s', PH.ex3().w, 1.5e10);
near('Ex 3  H amplitude = 53.1 mA/m', PH.ex3().H0, 53.05e-3, 2e-3);
// Example 9.7
near('Ex 9.7 H0 = 0.1326', PH.ex97().H0, 0.1326, 3e-4);
near('Ex 9.7 β = 3.33 × 10⁻³ rad/m', PH.ex97().beta, 3.333e-3, 3e-4);
// Example 9.8
near('Ex 9.8 β = 2/3 rad/m', PH.ex98().beta, 2 / 3, 1e-9);
near('Ex 9.8 H amplitude = 1/(3π)', PH.ex98().H0, 1 / (3 * Math.PI), 1e-9);
// Retarded potential: 3 m in free space = 10 ns
near('Retarded delay R/u (3 m, εr = 1) = 10 ns', PH.retardDelay(3, 1), 1e-8);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
