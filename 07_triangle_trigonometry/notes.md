# Unit 07: Triangle Trigonometry

## 1. Right Triangle Trigonometry (SOHCAHTOA)

### Definitions

For a right triangle with acute angle $A$, label the sides relative to angle $A$:
- **opposite (opp):** the side across from angle $A$
- **adjacent (adj):** the side next to angle $A$ (not the hypotenuse)
- **hypotenuse (hyp):** the side opposite the right angle (always the longest side)

The six trigonometric ratios are:

$$\sin A = \frac{\text{opp}}{\text{hyp}} \qquad \cos A = \frac{\text{adj}}{\text{hyp}} \qquad \tan A = \frac{\text{opp}}{\text{adj}}$$

$$\csc A = \frac{\text{hyp}}{\text{opp}} \qquad \sec A = \frac{\text{hyp}}{\text{adj}} \qquad \cot A = \frac{\text{adj}}{\text{opp}}$$

**Memory device:** SOHCAHTOA
- **S**in = **O**pp/**H**yp
- **C**os = **A**dj/**H**yp
- **T**an = **O**pp/**A**dj

The reciprocal functions: $\csc = \frac{1}{\sin}$, $\sec = \frac{1}{\cos}$, $\cot = \frac{1}{\tan}$.

### Exact Values from Special Triangles

**30-60-90 triangle:** sides are in ratio $x : x\sqrt{3} : 2x$

| Angle | sin | cos | tan |
|-------|-----|-----|-----|
| $30°$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$ |
| $60°$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ | $\sqrt{3}$ |

**45-45-90 triangle:** sides are in ratio $x : x : x\sqrt{2}$

| Angle | sin | cos | tan |
|-------|-----|-----|-----|
| $45°$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $1$ |

**Common mistake:** Confusing which side is opposite vs. adjacent. Always re-label relative to the angle you are working with.

### Worked Example 1 — Finding trig ratios from a right triangle

A right triangle has legs $BC = 15$ and $AC = 8$, with the right angle at $C$. Find $\sin A$, $\cos A$, and $\tan A$.

**Step 1.** Find the hypotenuse using the Pythagorean theorem:
$$AB = \sqrt{BC^2 + AC^2} = \sqrt{15^2 + 8^2} = \sqrt{225 + 64} = \sqrt{289} = 17$$

**Step 2.** Label sides relative to angle $A$: opp $= BC = 15$, adj $= AC = 8$, hyp $= AB = 17$.

**Step 3.** Apply SOHCAHTOA:
$$\sin A = \frac{15}{17} \approx 0.882 \qquad \cos A = \frac{8}{17} \approx 0.471 \qquad \tan A = \frac{15}{8} = 1.875$$

**Step 4.** Find angle $A$:
$$A = \sin^{-1}\!\left(\frac{15}{17}\right) \approx 61.9°$$

### Worked Example 2 — Solving a right triangle

Angle $A = 52°$, side $AC = 10$ (the side adjacent to $A$). Find the opposite side $BC$ and hypotenuse $AB$.

**Step 1.** Use $\tan A = \frac{\text{opp}}{\text{adj}}$:
$$\tan 52° = \frac{BC}{10} \implies BC = 10 \tan 52° \approx 10(1.2799) \approx 12.8$$

**Step 2.** Use $\cos A = \frac{\text{adj}}{\text{hyp}}$:
$$\cos 52° = \frac{10}{AB} \implies AB = \frac{10}{\cos 52°} \approx \frac{10}{0.6157} \approx 16.2$$

**Step 3.** Find angle $B = 90° - 52° = 38°$.

---

## 2. General Angles and Reference Angles

### The General Angle Framework

For any angle $\theta$ in standard position (vertex at origin, initial side on positive $x$-axis), let $P(x, y)$ be any point on the terminal side and $r = \sqrt{x^2 + y^2}$ (always positive). Then:

$$\sin\theta = \frac{y}{r} \qquad \cos\theta = \frac{x}{r} \qquad \tan\theta = \frac{y}{x}$$

$$\csc\theta = \frac{r}{y} \qquad \sec\theta = \frac{r}{x} \qquad \cot\theta = \frac{x}{y}$$

### Signs by Quadrant — "All Students Take Calculus"

| Quadrant | Positive functions |
|----------|--------------------|
| I (All) | All: sin, cos, tan all positive |
| II (Students) | sin (and csc) positive |
| III (Take) | tan (and cot) positive |
| IV (Calculus) | cos (and sec) positive |

### Reference Angles

The **reference angle** $\theta'$ is the acute angle formed between the terminal side of $\theta$ and the $x$-axis.

| Quadrant | Reference angle |
|----------|----------------|
| I | $\theta' = \theta$ |
| II | $\theta' = 180° - \theta$ |
| III | $\theta' = \theta - 180°$ |
| IV | $\theta' = 360° - \theta$ |

To find a trig value of any angle:
1. Find the reference angle.
2. Evaluate the trig function at the reference angle (use exact values if possible).
3. Apply the correct sign based on the quadrant.

### Coterminal Angles

Two angles are **coterminal** if they share the same terminal side. Add or subtract multiples of $360°$ (or $2\pi$) to find coterminal angles.

$$\theta + 360°k, \quad k \in \mathbb{Z}$$

To evaluate a trig function of a large angle, subtract (or add) $360°$ repeatedly until the angle is in $[0°, 360°)$, then use the reference angle method.

**Example:** $\csc(3090°)$. Subtract $360°$ repeatedly: $3090 - 8(360) = 3090 - 2880 = 210°$. So $\csc(3090°) = \csc(210°) = \frac{1}{\sin 210°} = \frac{1}{-1/2} = -2$.

### Worked Example 3 — Trig values using reference angles

Find $\sin 150°$, $\tan(-135°)$, $\cos 390°$.

**$\sin 150°$:** Quadrant II. Reference angle $= 180° - 150° = 30°$. $\sin 30° = \frac{1}{2}$. In QII, sin is positive. So $\sin 150° = \frac{1}{2}$.

**$\tan(-135°)$:** $-135°$ is coterminal with $-135° + 360° = 225°$. Quadrant III, reference angle $= 225° - 180° = 45°$. $\tan 45° = 1$. In QIII, tan is positive. So $\tan(-135°) = 1$.

**$\cos 390°$:** $390° - 360° = 30°$. Quadrant I. $\cos 30° = \frac{\sqrt{3}}{2}$. So $\cos 390° = \frac{\sqrt{3}}{2}$.

### Quadrantal Angles

| $\theta$ | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
|----------|-------------|-------------|-------------|
| $0°$ | $0$ | $1$ | $0$ |
| $90°$ | $1$ | $0$ | undefined |
| $180°$ | $0$ | $-1$ | $0$ |
| $270°$ | $-1$ | $0$ | undefined |
| $360°$ | $0$ | $1$ | $0$ |

---

## 3. The Unit Circle

The **unit circle** is the circle $x^2 + y^2 = 1$ centered at the origin. Because $r = 1$, every point on the unit circle is $(\cos\theta, \sin\theta)$.

### Key Points on the Unit Circle (degrees)

| Angle | $\cos\theta$ | $\sin\theta$ |
|-------|-------------|-------------|
| $0°$ | $1$ | $0$ |
| $30°$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ |
| $45°$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ |
| $60°$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $90°$ | $0$ | $1$ |
| $120°$ | $-\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $135°$ | $-\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ |
| $150°$ | $-\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ |
| $180°$ | $-1$ | $0$ |
| $210°$ | $-\dfrac{\sqrt{3}}{2}$ | $-\dfrac{1}{2}$ |
| $225°$ | $-\dfrac{\sqrt{2}}{2}$ | $-\dfrac{\sqrt{2}}{2}$ |
| $240°$ | $-\dfrac{1}{2}$ | $-\dfrac{\sqrt{3}}{2}$ |
| $270°$ | $0$ | $-1$ |
| $300°$ | $\dfrac{1}{2}$ | $-\dfrac{\sqrt{3}}{2}$ |
| $315°$ | $\dfrac{\sqrt{2}}{2}$ | $-\dfrac{\sqrt{2}}{2}$ |
| $330°$ | $\dfrac{\sqrt{3}}{2}$ | $-\dfrac{1}{2}$ |
| $360°$ | $1$ | $0$ |

The unit circle works for all six functions: once you know $\sin\theta$ and $\cos\theta$, compute $\tan\theta = \frac{\sin\theta}{\cos\theta}$, $\csc\theta = \frac{1}{\sin\theta}$, $\sec\theta = \frac{1}{\cos\theta}$, $\cot\theta = \frac{\cos\theta}{\sin\theta}$.

### Worked Example 4 — Reciprocal functions

Find $\sec(45°)$, $\csc(-150°)$, $\cot(30°)$.

**$\sec(45°)$:** $\sec = \frac{1}{\cos}$, and $\cos 45° = \frac{\sqrt{2}}{2}$. So $\sec(45°) = \frac{1}{\sqrt{2}/2} = \frac{2}{\sqrt{2}} = \sqrt{2}$.

**$\csc(-150°)$:** $-150°$ is coterminal with $210°$. $\sin 210° = -\frac{1}{2}$. So $\csc(-150°) = \frac{1}{-1/2} = -2$.

**$\cot(30°)$:** $\cot = \frac{\cos}{\sin} = \frac{\sqrt{3}/2}{1/2} = \sqrt{3}$.

### Worked Example 5 — Finding the angle given a trig value

Find all $\theta$ with $0° \le \theta < 360°$ such that $\sin\theta = -\frac{\sqrt{3}}{2}$.

**Step 1.** The reference angle: $\sin\theta' = \frac{\sqrt{3}}{2}$ means $\theta' = 60°$.

**Step 2.** Where is sin negative? Quadrants III and IV.

**Step 3.** QIII: $\theta = 180° + 60° = 240°$. QIV: $\theta = 360° - 60° = 300°$.

Answer: $\theta = 240°$ or $\theta = 300°$.

---

## 4. Law of Cosines

Use the **Law of Cosines** when you know **SAS** (two sides and the included angle) or **SSS** (all three sides).

### Formulas (all three forms)

$$a^2 = b^2 + c^2 - 2bc\cos A$$
$$b^2 = a^2 + c^2 - 2ac\cos B$$
$$c^2 = a^2 + b^2 - 2ab\cos C$$

To find an angle from three known sides, solve for the cosine:

$$\cos A = \frac{b^2 + c^2 - a^2}{2bc}$$

**Convention:** Vertices are $A$, $B$, $C$; side $a$ is opposite vertex $A$, side $b$ opposite $B$, side $c$ opposite $C$.

**When to use:** Law of Cosines requires knowing the angle between two sides (SAS) or all three sides (SSS). It reduces to the Pythagorean theorem when the angle is $90°$.

### Worked Example 6 — SAS

In $\triangle ABC$, $b = 28$, $c = 24$, $A = 142°$. Find side $a$.

$$a^2 = b^2 + c^2 - 2bc\cos A = 28^2 + 24^2 - 2(28)(24)\cos 142°$$
$$= 784 + 576 - 1344\cos 142°$$
$$= 1360 - 1344(-0.7880)$$
$$= 1360 + 1059.0 = 2419.0$$
$$a = \sqrt{2419.0} \approx 49.2$$

### Worked Example 7 — SSS (finding an angle)

In $\triangle ABC$, $a = 10$, $b = 3$, $c = 12$. Find angle $B$.

$$\cos B = \frac{a^2 + c^2 - b^2}{2ac} = \frac{100 + 144 - 9}{2(10)(12)} = \frac{235}{240} \approx 0.9792$$
$$B = \cos^{-1}(0.9792) \approx 11.7°$$

**Worked Example 7b** — Full triangle: $a = 14.3$, $b = 10.6$, $c = 22.2$. Find all angles.

Find $C$ (largest side, so largest angle — check for obtuse):
$$\cos C = \frac{14.3^2 + 10.6^2 - 22.2^2}{2(14.3)(10.6)} = \frac{204.49 + 112.36 - 492.84}{303.56} = \frac{-175.99}{303.56} \approx -0.5799$$
$$C = \cos^{-1}(-0.5799) \approx 125.5°$$

Find $A$:
$$\cos A = \frac{10.6^2 + 22.2^2 - 14.3^2}{2(10.6)(22.2)} = \frac{112.36 + 492.84 - 204.49}{470.64} = \frac{400.71}{470.64} \approx 0.8514$$
$$A \approx 31.6°$$

Then $B = 180° - 125.5° - 31.6° = 22.9°$.

---

## 5. Law of Sines

Use the **Law of Sines** for **ASA**, **AAS**, or the ambiguous **SSA** case.

$$\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}$$

Equivalently: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$.

### Worked Example 8 — AAS

$A = 35°$, $C = 40°$, $b = 10$ cm. Find $B$, $a$, and $c$.

**Step 1.** $B = 180° - 35° - 40° = 105°$.

**Step 2.** Set up ratios using the known pair $(b, B)$:
$$\frac{a}{\sin 35°} = \frac{10}{\sin 105°} \implies a = \frac{10\sin 35°}{\sin 105°} \approx \frac{10(0.5736)}{0.9659} \approx 5.9 \text{ cm}$$

**Step 3.**
$$\frac{c}{\sin 40°} = \frac{10}{\sin 105°} \implies c = \frac{10\sin 40°}{\sin 105°} \approx \frac{10(0.6428)}{0.9659} \approx 6.7 \text{ cm}$$

---

## 6. The Ambiguous Case (SSA)

When given two sides and an angle opposite one of them (SSA), there may be **0, 1, or 2** triangles. Given $A$, $a$, and $b$:

**Process:**
1. Compute $h = b\sin A$ (the altitude from $B$).
2. Compare $a$ vs. $h$ and $a$ vs. $b$:
   - If $a < h$: **no solution** (side $a$ too short to reach the base)
   - If $a = h$: **one solution** (right triangle)
   - If $h < a < b$: **two solutions**
   - If $a \ge b$: **one solution**

**For the two-solution case**, find both possible triangles:
- Solve $\sin C = \frac{b\sin A}{a}$ to get $C_1 = \sin^{-1}(\text{value})$.
- Second angle: $C_2 = 180° - C_1$.
- Check that $A + C_2 < 180°$; if not, discard $C_2$.
- Solve for the remaining sides in each triangle.

### Worked Example 9 — Two solutions (SSA)

$A = 42°$, $a = 10$ ft, $c = 12$ ft. Find all possible triangles.

**Step 1.** Set up: $\frac{\sin C}{c} = \frac{\sin A}{a}$
$$\sin C = \frac{c\sin A}{a} = \frac{12\sin 42°}{10} = \frac{12(0.6691)}{10} = 0.8029$$

**Step 2.** $C_1 = \sin^{-1}(0.8029) \approx 53.4°$. Since $\sin$ is also positive in QII: $C_2 = 180° - 53.4° = 126.6°$.

**Step 3.** Check both:
- Triangle 1: $A + C_1 = 42° + 53.4° = 95.4° < 180°$ ✓ → $B_1 = 84.6°$
- Triangle 2: $A + C_2 = 42° + 126.6° = 168.6° < 180°$ ✓ → $B_2 = 11.4°$

**Step 4.** Find side $b$ for each:
$$b_1 = \frac{a\sin B_1}{\sin A} = \frac{10\sin 84.6°}{\sin 42°} \approx \frac{10(0.9954)}{0.6691} \approx 14.9 \text{ ft}$$
$$b_2 = \frac{a\sin B_2}{\sin A} = \frac{10\sin 11.4°}{\sin 42°} \approx \frac{10(0.1977)}{0.6691} \approx 3.0 \text{ ft}$$

---

## 7. Area Formulas

### SAS Area Formula

When two sides and the **included** angle are known:
$$\text{Area} = \frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A = \frac{1}{2}ac\sin B$$

### Heron's Formula (SSS)

When all three sides are known, compute the **semi-perimeter**:
$$s = \frac{a + b + c}{2}$$

Then:
$$\text{Area} = \sqrt{s(s-a)(s-b)(s-c)}$$

### Worked Example 10 — Area with SAS

Find the area of $\triangle ABC$ where $b = 7$, $c = 10$, $A = 65°$.

$$\text{Area} = \frac{1}{2}bc\sin A = \frac{1}{2}(7)(10)\sin 65° = 35(0.9063) \approx 31.7 \text{ sq units}$$

### Worked Example 11 — Heron's Formula

A triangle has sides $a = 6$, $b = 8$, $c = 10$.

$$s = \frac{6+8+10}{2} = 12$$
$$\text{Area} = \sqrt{12(12-6)(12-8)(12-10)} = \sqrt{12 \cdot 6 \cdot 4 \cdot 2} = \sqrt{576} = 24 \text{ sq units}$$

### AAS Area Formulas

If you know two angles and a side, you can use:
$$\text{Area} = \frac{a^2 \sin B \sin C}{2\sin A}$$

---

## 8. Applied Problems

The Law of Sines and Law of Cosines are commonly used for surveying and navigation problems. Key approach:

1. Draw a diagram and label all known angles and sides.
2. Identify which law to use (SAS/SSS → Law of Cosines; AAS/ASA/SSA → Law of Sines).
3. Solve for the unknown and check that the answer is reasonable.

### Worked Example 12 — Fire spotting

Two ranger stations 5000 m apart sight a fire. Station 1 measures an angle of $52°$ and Station 2 measures an angle of $41°$. How far is the fire from Station 1?

**Step 1.** The third angle at the fire: $C = 180° - 52° - 41° = 87°$.

**Step 2.** Label: the baseline (between stations) is $c = 5000$ m, opposite the fire angle $C = 87°$. We want side $b$ (distance from Station 1).

$$\frac{b}{\sin 41°} = \frac{5000}{\sin 87°}$$
$$b = \frac{5000\sin 41°}{\sin 87°} \approx \frac{5000(0.6561)}{0.9986} \approx 3280 \text{ m}$$

---

## Summary: When to Use Each Law

| Given | Use |
|-------|-----|
| Right triangle | SOHCAHTOA |
| SAS (two sides, included angle) | Law of Cosines |
| SSS (all three sides) | Law of Cosines |
| ASA or AAS (two angles, one side) | Law of Sines |
| SSA (two sides, non-included angle) | Law of Sines (check ambiguous case) |
