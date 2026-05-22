# Unit 08: Trigonometric Graphing

## 1. Radian Measure

### Degrees and Radians

A **radian** is the angle subtended at the center of a circle by an arc equal in length to the radius.

The circumference of a circle is $C = 2\pi r$. For a unit circle ($r = 1$), the full circumference is $2\pi$. Since a full rotation is $360°$:

$$180° = \pi \text{ radians}$$

This is the fundamental conversion:
$$1° = \frac{\pi}{180} \text{ rad} \approx 0.0174 \text{ rad}$$
$$1 \text{ rad} = \frac{180°}{\pi} \approx 57.3°$$

### Conversion Formulas

**Degrees to radians:** multiply by $\dfrac{\pi}{180}$

$$\theta_{\text{rad}} = \theta_{\text{deg}} \times \frac{\pi}{180}$$

**Radians to degrees:** multiply by $\dfrac{180}{\pi}$

$$\theta_{\text{deg}} = \theta_{\text{rad}} \times \frac{180}{\pi}$$

### Worked Example 1 — Converting units

**$90°$ to radians:**
$$90° \times \frac{\pi}{180} = \frac{90\pi}{180} = \frac{\pi}{2} \text{ rad}$$

**$10°$ to radians:**
$$10° \times \frac{\pi}{180} = \frac{10\pi}{180} = \frac{\pi}{18} \text{ rad}$$

**$14$ radians to degrees:**
$$14 \times \frac{180°}{\pi} = \frac{2520°}{\pi} \approx 802.1°$$

### Radian Values on the Unit Circle

| Degrees | Radians |
|---------|---------|
| $0°$ | $0$ |
| $30°$ | $\dfrac{\pi}{6}$ |
| $45°$ | $\dfrac{\pi}{4}$ |
| $60°$ | $\dfrac{\pi}{3}$ |
| $90°$ | $\dfrac{\pi}{2}$ |
| $120°$ | $\dfrac{2\pi}{3}$ |
| $135°$ | $\dfrac{3\pi}{4}$ |
| $150°$ | $\dfrac{5\pi}{6}$ |
| $180°$ | $\pi$ |
| $210°$ | $\dfrac{7\pi}{6}$ |
| $225°$ | $\dfrac{5\pi}{4}$ |
| $240°$ | $\dfrac{4\pi}{3}$ |
| $270°$ | $\dfrac{3\pi}{2}$ |
| $300°$ | $\dfrac{5\pi}{3}$ |
| $315°$ | $\dfrac{7\pi}{4}$ |
| $330°$ | $\dfrac{11\pi}{6}$ |
| $360°$ | $2\pi$ |

### Trig Values in Radians

Once you know the radian label, use the same unit circle values. The function doesn't change — only the label of the angle does.

**Worked Example 2 — Trig values in radians**

$$\sin\!\left(\frac{2\pi}{3}\right) = \sin 120° = \frac{\sqrt{3}}{2}$$

$$\csc\!\left(\frac{3\pi}{2}\right) = \csc 270° = \frac{1}{\sin 270°} = \frac{1}{-1} = -1$$

$$\cos\!\left(\frac{7\pi}{6}\right) = \cos 210° = -\frac{\sqrt{3}}{2}$$

$$\sec\!\left(\frac{3\pi}{4}\right) = \sec 135° = \frac{1}{\cos 135°} = \frac{1}{-\sqrt{2}/2} = -\sqrt{2}$$

$$\tan\!\left(\frac{5\pi}{4}\right) = \tan 225° = 1 \quad (\text{QIII, ref } 45°, \tan +)$$

$$\cot\!\left(\frac{\pi}{3}\right) = \frac{\cos(\pi/3)}{\sin(\pi/3)} = \frac{1/2}{\sqrt{3}/2} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$$

---

## 2. Graphing $y = \sin x$

### The Sine Curve from a Table

Build a table of key values (using degrees for intuition; the graph is the same in radians):

| $x$ | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ | $120°$ | $135°$ | $150°$ | $180°$ | $270°$ | $360°$ |
|-----|------|-------|-------|-------|-------|--------|--------|--------|--------|--------|--------|
| $\sin x$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-1$ | $0$ |

### Key Features of $y = \sin x$

- **Amplitude:** $1$ (maximum value $= 1$, minimum value $= -1$; amplitude $= \frac{1-(-1)}{2} = 1$)
- **Period:** $2\pi$ (or $360°$) — the curve repeats every $360°$
- **Midline:** $y = 0$ (the $x$-axis)
- **Key points in one period:** $(0, 0)$, $\left(\frac{\pi}{2}, 1\right)$, $(\pi, 0)$, $\left(\frac{3\pi}{2}, -1\right)$, $(2\pi, 0)$

The sine curve starts at $(0, 0)$, rises to a maximum at $\frac{\pi}{2}$, returns to $0$ at $\pi$, drops to a minimum at $\frac{3\pi}{2}$, and returns to $0$ at $2\pi$.

---

## 3. Transformations of $y = A\sin(Bx) + C$

### Parameters

For the function $y = A\sin(Bx) + C$:

| Parameter | Effect | Formula |
|-----------|--------|---------|
| $A$ | **Amplitude** | $\text{amp} = |A|$; if $A < 0$, graph reflects over $x$-axis |
| $B$ | **Period** | $\text{period} = \dfrac{2\pi}{|B|}$ (or $\dfrac{360°}{|B|}$ in degrees) |
| $C$ | **Vertical shift** | Midline is $y = C$; shifts graph up (if $C > 0$) or down (if $C < 0$) |

**Amplitude** $= \dfrac{\text{max} - \text{min}}{2}$

**Period for tangent:** $\text{period} = \dfrac{\pi}{|B|}$

### Worked Example 3 — Amplitude only

$y = 3\sin x$: amplitude $= 3$, period $= 2\pi$, midline $y = 0$.
Max $= 3$, min $= -3$.

$y = -2\sin x$: amplitude $= 2$, period $= 2\pi$, midline $y = 0$.
The graph is reflected over the $x$-axis. Max $= 2$ (at $x = \frac{3\pi}{2}$), min $= -2$ (at $x = \frac{\pi}{2}$).

### Worked Example 4 — Period change

$y = \sin(2x)$: amplitude $= 1$, period $= \frac{2\pi}{2} = \pi$.
The curve completes a full cycle in $\pi$ radians (half as long as $y = \sin x$).

$y = 5\sin(3x)$: amplitude $= 5$, period $= \frac{2\pi}{3}$ (or $120°$).

$y = \sin\!\left(\frac{x}{2}\right) = \sin\!\left(\frac{1}{2}x\right)$: period $= \frac{2\pi}{1/2} = 4\pi$.
A fractional $B$ stretches the period.

**Common mistake:** Confusing $y = \sin(2x)$ period $= \pi$ (NOT $4\pi$). Period $= \frac{2\pi}{|B|}$, so larger $B$ means shorter period.

### Worked Example 5 — Vertical shift

$y = 3\sin x + 4$: amplitude $= 3$, period $= 2\pi$, midline $y = 4$.
Max $= 4 + 3 = 7$ (at $x = \frac{\pi}{2}$), min $= 4 - 3 = 1$ (at $x = \frac{3\pi}{2}$).

$y = -4\sin x$: amplitude $= 4$, reflected. Maximum of $4$ occurs at $x = \frac{3\pi}{2}$; minimum of $-4$ at $x = \frac{\pi}{2}$.

### Worked Example 6 — Combined transformations

$y = -1 + 3\sin(2\theta)$: rewrite as $y = 3\sin(2\theta) - 1$.
- Amplitude $= 3$, period $= \frac{2\pi}{2} = \pi$, vertical shift $= -1$ (midline $y = -1$).
- Max $= -1 + 3 = 2$, min $= -1 - 3 = -4$.

$y = 4\sin\!\left(\frac{\theta}{4}\right) + 2$:
- Amplitude $= 4$, period $= \frac{2\pi}{1/4} = 8\pi$, midline $y = 2$.
- Max $= 2 + 4 = 6$, min $= 2 - 4 = -2$.

$y = 2\sin(2\theta) + 2$:
- Amplitude $= 2$, period $= \pi$, midline $y = 2$.
- Max $= 4$, min $= 0$.

$y = -2 + \frac{1}{2}\sin\!\left(\frac{\theta}{3}\right)$:
- Amplitude $= \frac{1}{2}$, period $= \frac{2\pi}{1/3} = 6\pi$, midline $y = -2$.

---

## 4. Graphing $y = \cos x$

### The Cosine Curve from a Table

| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{6}$ | $\pi$ |
|-----|-----|------|------|------|------|------|------|------|------|
| $\cos x$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-\frac{1}{2}$ | $-\frac{\sqrt{2}}{2}$ | $-\frac{\sqrt{3}}{2}$ | $-1$ |

### Key Features of $y = \cos x$

- **Amplitude:** $1$ (same as sine)
- **Period:** $2\pi$
- **Midline:** $y = 0$
- **Key points:** $(0, 1)$, $\left(\frac{\pi}{2}, 0\right)$, $(\pi, -1)$, $\left(\frac{3\pi}{2}, 0\right)$, $(2\pi, 1)$

The cosine curve starts at a **maximum** of $1$ (not at $0$ like sine). It decreases to $0$, drops to a minimum of $-1$, returns to $0$, and comes back to $1$.

### Transformations of $y = A\cos(B\theta) + C$

Same rules as sine:
- $y = \cos\theta + 2$: midline $y = 2$, amplitude $1$, period $2\pi$. Max $= 3$, min $= 1$.
- $y = 3\cos(2\theta)$: amplitude $3$, period $\pi$.
- $y = 2\cos\!\left(\frac{\theta}{5}\right)$: amplitude $2$, period $\frac{2\pi}{1/5} = 10\pi$.

**Worked Example 7 — Cosine transformations**

$y = \frac{1}{2}\cos\!\left(\frac{\theta}{2}\right) + 1$:
- Amplitude $= \frac{1}{2}$, period $= \frac{2\pi}{1/2} = 4\pi$, midline $y = 1$.
- Max $= 1 + \frac{1}{2} = \frac{3}{2}$, min $= 1 - \frac{1}{2} = \frac{1}{2}$.

$y = 2\cos\!\left(\frac{\theta}{2}\right) - 2$:
- Amplitude $= 2$, period $= 4\pi$, midline $y = -2$.
- Max $= 0$, min $= -4$.

---

## 5. Graphing $y = \tan x$

### Key Features of $y = \tan x$

Build a partial table:

| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|-----|-----|------|------|------|------|
| $\tan x$ | $0$ | $\approx 0.58$ | $1$ | $\approx 1.73$ | undefined |

- **Period:** $\pi$ (not $2\pi$ — tangent repeats every $\pi$ radians)
- **Vertical asymptotes:** at $x = \frac{\pi}{2} + k\pi$ for integer $k$ (where cosine $= 0$)
- **No amplitude** (tangent has no maximum or minimum)
- The graph passes through the origin and increases without bound approaching the asymptote

### Transformations of $y = A\tan(Bx) + C$

- Period $= \dfrac{\pi}{|B|}$
- Vertical shift $C$: shifts midline up/down
- $A$ stretches vertically but there is no amplitude in the traditional sense

**Examples:**
- $y = 3\tan x$: period $= \pi$, asymptotes at $x = \pm\frac{\pi}{2}, \pm\frac{3\pi}{2}, \ldots$
- $y = \tan(3\theta)$: period $= \frac{\pi}{3}$
- $y = 2\tan\!\left(\frac{\theta}{3}\right) + 1$: period $= \frac{\pi}{1/3} = 3\pi$, vertical shift $+1$
- $y = 4\tan\theta$: period $= \pi$
- $y = 4\tan(2\theta)$: period $= \frac{\pi}{2}$
- $y = \tan\!\left(\frac{\theta}{2}\right)$: period $= \frac{\pi}{1/2} = 2\pi$
- $y = \frac{1}{2}\tan\!\left(\frac{\theta}{2}\right)$: period $= 2\pi$

---

## 6. Reading Graphs and Writing Equations

### From a Graph to an Equation

Given a graph of a sinusoidal curve:
1. **Find the midline** $C$: midline $= \frac{\text{max} + \text{min}}{2}$
2. **Find the amplitude** $|A|$: amplitude $= \frac{\text{max} - \text{min}}{2}$
3. **Find the period**, then solve for $B$: $B = \frac{2\pi}{\text{period}}$
4. **Determine the sign of $A$**: negative if the curve starts at a minimum (for sine) or starts decreasing (for cosine).
5. Assemble: $y = A\sin(Bx) + C$ or $y = A\cos(Bx) + C$.

### Worked Example 8 — Reading a graph

A sinusoidal curve has a maximum of $8$ and minimum of $2$, and completes one full cycle over $\pi$.

1. Midline: $C = \frac{8+2}{2} = 5$
2. Amplitude: $A = \frac{8-2}{2} = 3$
3. Period $= \pi$, so $B = \frac{2\pi}{\pi} = 2$
4. Equation: $y = 3\sin(2x) + 5$

---

## 7. Summary of Parameters

| Function | Amplitude | Period | Midline (vertical shift) |
|----------|-----------|--------|--------------------------|
| $y = A\sin(Bx) + C$ | $|A|$ | $\dfrac{2\pi}{|B|}$ | $y = C$ |
| $y = A\cos(Bx) + C$ | $|A|$ | $\dfrac{2\pi}{|B|}$ | $y = C$ |
| $y = A\tan(Bx) + C$ | none | $\dfrac{\pi}{|B|}$ | $y = C$ |

**Quick checklist when analyzing $y = A\sin(Bx) + C$:**
1. Amplitude $= |A|$
2. If $A < 0$: graph is reflected over the midline
3. Period $= \frac{2\pi}{|B|}$ (or $\frac{360°}{|B|}$ in degrees)
4. Midline $= y = C$; max $= C + |A|$; min $= C - |A|$
