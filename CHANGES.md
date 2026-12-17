# Content changes and corrections

Slide numbers refer to the original deck, `ECCE4023_Chapter_9_FL96.pptx` (55 slides). Its footers were typed by hand and skip 27, 34, 36 and 43. The file has no hidden slides, so the gaps come from deleted slides. The HTML version numbers its slides automatically (1–73).

## Corrections

| Slide | Change | Reason |
|---|---|---|
| 21 (Example 9.1c, step 3) | `= −480 sin(10⁶t − y/2) sin(y/2) V` → **`= +480 sin(10⁶t − y/2) sin(y/2) V`** | With A = 10⁶t − y and B = 10⁶t, the slide's identity gives cos A − cos B = −2 sin(10⁶t − y/2) sin(−y/2) = +2 sin(10⁶t − y/2) sin(y/2). Checked numerically. The line above it and both methods (slides 21 and 22) were already correct. The speaker note “The printed simplified sign needs review” is replaced with the corrected statement. |
| 53 (Q7 answer, “Why”) | Justification rewritten | The old text said that B, C and D are all valid “under the cosine, e^−jωt or sine conventions”. But Re(E_s e^−jωt) = 10 cos(ωt − 4x) travels towards +x, which is a different field from B's 10 cos(ωt + 4x). The new text explains why A is the answer, that D is the same field with a sine reference, and that C mixes conventions and reverses the direction of travel. The answer (A) is unchanged. |
| 52, 53 (Q7 notes) | Speaker notes updated to match | The question note no longer calls the question ambiguous. The answer note follows the new justification. |
| 34 (Q4 notes) | “Use the graph as a rough check” → “Estimate the order of magnitude first” | The slide has no graph. A new experiment, *Conductor or dielectric?*, now supplies the σ/ωε-versus-frequency graph after the answer is revealed. It marks the 10 MHz point (88.8) and the ≈ 0.89 GHz crossover. |
| 55 (answer key notes) | The Q7 sentence is reworded to match the new justification | Consistency. |

## Restructuring (content unchanged)

- **Question and answer slides merged** into one live poll slide each: Q1 (9, 10), Q2 (17, 18), Q3 (28, 29), Q4 (34, 35), Q5 (40, 41), Q6 (50, 51), Q7 (52, 53). The question's notes are shown first, and the answer's notes appear in the console after the reveal.
- **Exercises split** into a working slide with timer and answer boxes, followed by the solution. Exercise 2 (slide 27) and Exercise 3 (slide 42) had the problem and solution on one slide, and each is now two or three slides.
- **One-third rule:** slides with four build steps are split across two slides (20, 24, 26, 42, 43, 48, 49), and every numbered step is revealed one click at a time.
- **Example 9.7 (slide 48)** is rebuilt as two clean step sequences. On the original slide, the right-hand column (multiply, divide, result) was interleaved with the steps.
- **Slide 14:** three equations stored only as images (`e1.png`–`e3.png`, with no LaTeX alt-text) were retyped as LaTeX from the images.
- **Slide 15:** an unrenderable symbol after “cut flux” was removed. The part labels that were overlaid on the figure (armature coil, brushes, commutator) are now in the caption.
- **Answer key (slide 55)** became a live results slide: the answer key plus class % correct for each item and each learning outcome, with CSV export.

## Added

- Slide 2 of the HTML version: **Join on your phone** (QR code, session code, live “students joined” counter).
- 15 interactive experiments placed next to the slides they support: Faraday's experiment, Lenz's law, Faraday calculator (after Q1), sliding-rod generator, DC machine/commutator, Example 9.1 cases a/b/c, rotating loop (Ex 9.2 and Q2), transformer, open the gap (after Q3), displacement current in a capacitor, conductor or dielectric (after Q4), EM wave with removable terms, retarded potential, rotating phasor, and phasor conventions (after Q7).
- Numeric answer boxes for Exercises 1–3, with a ±2 % tolerance.

## Verified, no change needed

Every worked number was recomputed: Q1 −1 V; Ex 9.1 19.2 sin 10⁶t V and −4.8 mV; Exercise 1 0.4 V / 20 mA / 1 mN / 8 mW; Ex 9.2 5.825 mV and 0.1525 A; Exercise 2 72 V; Ex 9.4 147.4 nA; Q4 88.8; Exercise 3 ω = 1.5 × 10¹⁰ rad/s and 53.1 mA/m; Ex 9.7 H₀ = ±0.1326 and β = ±3.33 × 10⁻³ rad/m; Ex 9.8 β = 2/3 rad/m and H amplitude 1/(3π). The only differences are rounding:

- Ex 9.4 uses ε₀ = 10⁻⁹/36π. With ε₀ = 8.854 × 10⁻¹² the result is 147.6 nA.
- Ex 9.7 uses the same ε₀ approximation. With the exact ε₀, H₀ = 0.1327.

The experiments use the same ε₀ as the slide they belong to, so their readouts match the slides.

The ✓ marks on the answer slides match the answer key on slide 55 for all seven questions.
