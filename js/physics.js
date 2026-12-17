// physics.js — formulas used by the experiments (also unit-tested in tests/physics.test.js)
(function (root) {
  'use strict';
  const PI = Math.PI;
  const EPS0 = 8.854e-12;              // used where the slide uses 8.854 × 10⁻¹² (Q4)
  const EPS0_36PI = 1e-9 / (36 * PI);  // used where the slide uses 10⁻⁹/36π (Ex 9.4, Ex 9.7)
  const MU0 = 4e-7 * PI;
  const C0 = 3e8;                      // the slides round c to 3 × 10⁸ m/s

  const F = {
    PI, EPS0, EPS0_36PI, MU0, C0,
    // Faraday: V = −N dΨ/dt
    emf: (N, dPsidt) => -N * dPsidt,
    // Q1: Ψ = (a t³ + b t) mWb
    q1Psi: (t, a = 1, b = -2) => (a * t ** 3 + b * t) * 1e-3,
    q1Emf: (N, t, a = 1, b = -2) => -N * (3 * a * t ** 2 + b) * 1e-3,
    // Sliding rod (Fig. 9.5, Exercise 1)
    rod({ B, l, u, R }) {
      const V = u * B * l, I = V / R, F = I * l * B, P = I * I * R;
      return { V, I, F, P, Pmech: F * u };
    },
    // Example 9.1 (rails 6 cm apart, B in mWb/m², ω = 10⁶)
    ex91: {
      w: 1e6, l: 0.06,
      a: t => 0.06 * 0.08 * 4e-3 * 1e6 * Math.sin(1e6 * t),                       // 19.2 sin ωt V
      b: (u = 20, B = 4e-3, l = 0.06) => -u * B * l,                                // −4.8 mV
      cTrans: (t, y) => 240 * (Math.cos(1e6 * t - y) - Math.cos(1e6 * t)),          // transformer term
      cMot: (t, y) => -4.8e-3 * Math.cos(1e6 * t - y),                              // motional term
      cSimplified: (t, y) => 480 * Math.sin(1e6 * t - y / 2) * Math.sin(y / 2),     // corrected sign
      psi: t => { const y = 20 * t; return (-0.24 * Math.sin(1e6 * t - y) + 0.24 * Math.sin(1e6 * t)) * 1e-3; }
    },
    // Example 9.2 / rotating loop: loop normal along ax at t = 0, rotating at ω about y
    rotLoop({ B0 = 0.05, A = 0.04 * 0.03, f = 50, R = 0.1, timeVarying = false }, t) {
      const w = 2 * PI * f, c = Math.cos(w * t), s = Math.sin(w * t);
      const B = timeVarying ? B0 * s : B0, dB = timeVarying ? B0 * w * c : 0;
      const trans = -A * c * dB;        // −∂B/∂t · A cos ωt
      const mot = B * A * w * s;        // from the changing projected area
      const V = trans + mot;
      return { V, trans, mot, i: V / R, psi: B * A * c };
    },
    transformer({ N1, N2, V1, f, A }) {
      const w = 2 * PI * f, phiPk = Math.SQRT2 * V1 / (N1 * w);
      return { V2: V1 * N2 / N1, ratio: N2 / N1, phiPk, BPk: phiPk / A };
    },
    capacitor({ S, d, er, V0, w, eps0 = EPS0_36PI }) {
      const C = er * eps0 * S / d;
      return { C, Id: C * w * V0, Ic: C * w * V0, Jd: er * eps0 * w * V0 / d };
    },
    lossRatio: (sigma, er, f, eps0 = EPS0) => sigma / (2 * PI * f * er * eps0),
    crossover: (sigma, er, eps0 = EPS0) => sigma / (2 * PI * er * eps0),
    // Exercise 3: E = 20 cos(ωt − βx) ay in free space
    ex3(beta = 50, E0 = 20) { const w = beta * C0, H0 = beta * E0 / (MU0 * w); return { w, H0 }; },
    ex97: (w = 1e6, E0 = 50) => ({ H0: E0 * Math.sqrt(EPS0_36PI / MU0), beta: w / C0 }),
    ex98: (w = 1e8, er = 4, E0 = 20) => { const beta = w * Math.sqrt(MU0 * er * EPS0_36PI); return { beta, H0: E0 * beta / (w * MU0) }; },
    retardDelay: (R, er = 1) => R / (C0 / Math.sqrt(er))
  };
  root.PHYS = F;
  if (typeof module !== 'undefined') module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
