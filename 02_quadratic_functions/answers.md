# Unit 2: Quadratic Functions — Worked Answers

---

**1.** Solve $x^2 + 8x - 9 = 0$ by completing the square.

Move constant: $x^2 + 8x = 9$

Add $\left(\dfrac{8}{2}\right)^2 = 16$ to both sides: $x^2 + 8x + 16 = 25$

$(x + 4)^2 = 25$

$x + 4 = \pm 5$

$$x = 1 \quad \text{or} \quad x = -9$$

Key move: half the coefficient of $x$, then square it. That's the number you add to both sides.

---

**2.** Solve $\dfrac{1}{2}y^2 - 3y - 2 = 0$ by completing the square.

Multiply through by 2: $y^2 - 6y - 4 = 0$

Move constant: $y^2 - 6y = 4$

Add $9$: $y^2 - 6y + 9 = 13$

$(y - 3)^2 = 13$

$$y = 3 \pm \sqrt{13}$$

Key move: when $a \neq 1$, clear the coefficient first (multiply through by $\dfrac{1}{a}$ or the appropriate multiple).

---

**3.** Solve $3x^2 - 12x + 7 = 0$ by completing the square.

Divide by 3: $x^2 - 4x + \dfrac{7}{3} = 0$

Move constant: $x^2 - 4x = -\dfrac{7}{3}$

Add $4$: $x^2 - 4x + 4 = 4 - \dfrac{7}{3} = \dfrac{5}{3}$

$(x - 2)^2 = \dfrac{5}{3}$

$$x = 2 \pm \sqrt{\frac{5}{3}} = 2 \pm \frac{\sqrt{15}}{3}$$

Key move: rationalize the square root if needed for clean form.

---

**4.** Find all real $k$ for which $2x^2 + kx + 3 = 0$ has exactly one real solution.

Exactly one real solution means the discriminant equals zero:

$$b^2 - 4ac = 0 \implies k^2 - 4(2)(3) = 0 \implies k^2 = 24 \implies k = \pm 2\sqrt{6}$$

When $k = 2\sqrt{6}$: $x = -\dfrac{2\sqrt{6}}{4} = -\dfrac{\sqrt{6}}{2}$ (double root).

When $k = -2\sqrt{6}$: $x = \dfrac{\sqrt{6}}{2}$ (double root).

Key move: double root $\iff$ discriminant $= 0$.

---

**5.** Solve $2x^2 + 8x + 10 = 0$ using the quadratic formula.

$a = 2$, $b = 8$, $c = 10$:

$$x = \frac{-8 \pm \sqrt{64 - 80}}{4} = \frac{-8 \pm \sqrt{-16}}{4} = \frac{-8 \pm 4i}{4} = -2 \pm i$$

Solutions: $x = -2 + i$ and $x = -2 - i$. These are complex conjugates.

Key move: when discriminant is negative, $\sqrt{\text{negative}} = i\sqrt{\text{positive}}$.

---

**6.** Solve $4x^2 - 3x + 2 = 0$ using the quadratic formula.

$a = 4$, $b = -3$, $c = 2$:

$$x = \frac{3 \pm \sqrt{9 - 32}}{8} = \frac{3 \pm \sqrt{-23}}{8} = \frac{3 \pm i\sqrt{23}}{8}$$

Key move: $b = -3$, so $-b = 3$ and $b^2 = 9$. Watch sign.

---

**7.** Determine nature of roots.

(a) $5x^2 + 7x + 2 = 0$: $\Delta = 49 - 40 = 9 > 0$. Two distinct real roots.

(b) $3x^2 - 4x + 2 = 0$: $\Delta = 16 - 24 = -8 < 0$. Two complex conjugate roots, no real roots.

Key move: compute $b^2 - 4ac$ and check its sign. No solving needed.

---

**8.** Can a parabola open upward ($a > 0$), have no $x$-intercepts, and have $y$-intercept below the $x$-axis ($c < 0$)?

No — this is impossible.

If $a > 0$ (opens upward) and $c < 0$ (vertex of $y$-intercept line is below origin, meaning $f(0) < 0$), then the parabola starts below the $x$-axis at $x = 0$. Since it opens upward and goes to $+\infty$ in both directions, it must cross the $x$-axis. So it must have real $x$-intercepts.

More precisely: $a > 0$ and $c < 0$ means $\Delta = b^2 - 4ac = b^2 - 4(\text{pos})(\text{neg}) = b^2 + \text{positive} > 0$. The discriminant must be positive, so two real roots always exist.

Watch out: a parabola opening upward with no $x$-intercepts must have $c > 0$ (if $b = 0$), i.e., the vertex is above the $x$-axis.

---

**9.** Find values of $k$ for which $3x^2 - 6x + k = 0$ has two real roots.

Two real roots requires $\Delta > 0$:

$$(-6)^2 - 4(3)(k) > 0 \implies 36 - 12k > 0 \implies k < 3$$

Key move: two real roots $\iff$ discriminant $> 0$.

---

**10.** Solve $x^4 + 5x^2 - 36 = 0$.

Let $u = x^2$: $u^2 + 5u - 36 = 0$

Factor: $(u + 9)(u - 4) = 0$

$u = -9$ or $u = 4$

Back-substitute:
- $x^2 = -9 \implies x = \pm 3i$
- $x^2 = 4 \implies x = \pm 2$

Solutions: $x = 2, -2, 3i, -3i$.

Key move: let $u = x^2$ to reduce to a quadratic. Always back-substitute to find all four solutions.

---

**11.** Solve $(x^2 - x)^2 - 5(x^2 - x) - 6 = 0$.

Let $u = x^2 - x$: $u^2 - 5u - 6 = 0$

Factor: $(u - 6)(u + 1) = 0$

$u = 6$ or $u = -1$

Back-substitute:
- $x^2 - x = 6 \implies x^2 - x - 6 = 0 \implies (x-3)(x+2) = 0 \implies x = 3$ or $x = -2$
- $x^2 - x = -1 \implies x^2 - x + 1 = 0 \implies x = \dfrac{1 \pm \sqrt{1 - 4}}{2} = \dfrac{1 \pm i\sqrt{3}}{2}$

Solutions: $x = 3,\ -2,\ \dfrac{1+i\sqrt{3}}{2},\ \dfrac{1-i\sqrt{3}}{2}$.

Key move: the substitution $u = x^2 - x$ works because both the first and second occurrences of the "middle" have exactly this expression.

---

**12.** Solve $x^{-2} - 2x^{-1} - 1 = 0$.

Let $u = x^{-1} = \dfrac{1}{x}$: $u^2 - 2u - 1 = 0$

Quadratic formula: $u = \dfrac{2 \pm \sqrt{4 + 4}}{2} = \dfrac{2 \pm 2\sqrt{2}}{2} = 1 \pm \sqrt{2}$

Back-substitute: $\dfrac{1}{x} = 1 + \sqrt{2}$ or $\dfrac{1}{x} = 1 - \sqrt{2}$

$$x = \frac{1}{1+\sqrt{2}} = \frac{1-\sqrt{2}}{(1+\sqrt{2})(1-\sqrt{2})} = \frac{1-\sqrt{2}}{-1} = \sqrt{2} - 1$$

$$x = \frac{1}{1-\sqrt{2}} = \frac{1+\sqrt{2}}{-1} = -(1+\sqrt{2}) = -1 - \sqrt{2}$$

Solutions: $x = \sqrt{2} - 1$ and $x = -1 - \sqrt{2}$.

Key move: rationalize when taking the reciprocal of a radical expression.

---

**13.** Solve $x^4 + x^2 - 12 = 0$.

Let $u = x^2$: $u^2 + u - 12 = 0$

Factor: $(u + 4)(u - 3) = 0$

$u = -4$ or $u = 3$

Back-substitute:
- $x^2 = -4 \implies x = \pm 2i$
- $x^2 = 3 \implies x = \pm\sqrt{3}$

Solutions: $x = \sqrt{3},\ -\sqrt{3},\ 2i,\ -2i$.

Key move: identify the quadratic-form structure. $x^4 + x^2 - 12$ looks like $t^2 + t - 12$ with $t = x^2$.

---

**14.** Write $y = x^2 - 6x + 11$ in vertex form.

Complete the square:

$y = (x^2 - 6x + 9) + 2 = (x - 3)^2 + 2$

Vertex form: $y - 2 = (x - 3)^2$

Vertex: $(3, 2)$.

Key move: add and subtract $\left(\dfrac{-6}{2}\right)^2 = 9$ inside the expression.

---

**15.** Write $f(x) = 2x^2 + 16x + 35$ in vertex form. State all key features.

Factor 2 from first two terms: $f(x) = 2(x^2 + 8x) + 35$

Complete the square inside: $x^2 + 8x + 16 - 16$:

$f(x) = 2(x^2 + 8x + 16) - 32 + 35 = 2(x + 4)^2 + 3$

Vertex form: $f(x) - 3 = 2(x + 4)^2$

- Vertex: $(-4, 3)$
- Axis of symmetry: $x = -4$
- Opens upward ($a = 2 > 0$)
- Domain: all real numbers
- Range: $f(x) \geq 3$
- Zeros: $f(x) = 0 \implies 2(x+4)^2 = -3 \implies (x+4)^2 = -\dfrac{3}{2}$. No real zeros (discriminant $< 0$, minimum above $x$-axis).

Key move: when completing the square with $a \neq 1$, factor $a$ out first, complete the square inside, then distribute the $a$ back through the constant term.

---

**16.** Graph $y = -2(3-x)(x-7)$.

First rewrite: note $(3-x) = -(x-3)$, so $y = -2 \cdot (-(x-3))(x-7) = 2(x-3)(x-7)$.

Wait — the negative was already in: $y = -2(3-x)(x-7)$. Let's just use the factors directly.

Zeros: $3 - x = 0 \implies x = 3$; $x - 7 = 0 \implies x = 7$.

Axis of symmetry: $x = \dfrac{3 + 7}{2} = 5$.

Vertex: $y(5) = -2(3-5)(5-7) = -2(-2)(-2) = -2(4) = -8$. Vertex: $(5, -8)$.

$y$-intercept: $y(0) = -2(3)(0-7) = -2(3)(-7) = 42$. Point: $(0, 42)$.

Direction: expand $y = -2(3-x)(x-7)$. The $x^2$ term comes from $(-2)(-x)(x) = 2x^2$. Wait — leading coefficient is positive, so opens upward? Let me re-examine.

$y = -2(3-x)(x-7)$. Expand: $(3-x)(x-7) = 3x - 21 - x^2 + 7x = -x^2 + 10x - 21$.

$y = -2(-x^2 + 10x - 21) = 2x^2 - 20x + 42$.

So $a = 2 > 0$: opens upward. Vertex is a minimum.

Vertex: $x = \dfrac{20}{4} = 5$. $y(5) = 2(25) - 100 + 42 = 50 - 100 + 42 = -8$. Vertex: $(5, -8)$.

Range: $y \geq -8$.

Key move: expand to standard form to confirm the sign of $a$ and thus the direction.

---

**17.** Graph $G(x) = 2 - \dfrac{1}{2}(x+1)^2$.

Already in vertex form with $h = -1$, $k = 2$, $a = -\dfrac{1}{2}$.

- Vertex: $(-1, 2)$
- Opens downward (maximum)
- Axis of symmetry: $x = -1$
- Domain: all reals
- Range: $G(x) \leq 2$

Zeros: $0 = 2 - \dfrac{1}{2}(x+1)^2 \implies (x+1)^2 = 4 \implies x + 1 = \pm 2 \implies x = 1$ or $x = -3$.

$y$-intercept: $G(0) = 2 - \dfrac{1}{2}(1)^2 = \dfrac{3}{2}$.

Key move: in vertex form, the vertex is read directly as $(h, k)$ — note the sign: $y = a(x - h)^2 + k$, so $G(x) = -\tfrac{1}{2}(x - (-1))^2 + 2$ gives $h = -1$.

---

**18.** Determine signs of $a$, $b$, $c$, $b^2 - 4ac$ from graph description: opens upward, $y$-intercept above origin, vertex to the left of $y$-axis, two positive $x$-intercepts.

(a) $a$: **positive** — opens upward.

(b) $b$: vertex is at $x = -\dfrac{b}{2a}$. Vertex to the left means $-\dfrac{b}{2a} < 0$. Since $a > 0$, $2a > 0$, so $-b < 0$, meaning $b > 0$. **Positive.**

(c) $c$: $y$-intercept $= c$, and it's above the $x$-axis. **Positive.**

(d) $b^2 - 4ac$: two $x$-intercepts means two real roots, so discriminant is **positive**.

Key move: use $x_{\text{vertex}} = -b/(2a)$ to determine the sign of $b$ from the vertex location.

---

**19.** Find a quadratic with $y$-intercept $2$, $x$-intercepts at $1$ and $5$.

Start with roots: $y = a(x-1)(x-5)$

Plug in $(0, 2)$: $2 = a(-1)(-5) = 5a \implies a = \dfrac{2}{5}$

$$y = \frac{2}{5}(x-1)(x-5) = \frac{2}{5}(x^2 - 6x + 5) = \frac{2}{5}x^2 - \frac{12}{5}x + 2$$

Key move: start from the factored form $y = a(x - r)(x - s)$, then use the extra point to solve for $a$.

---

**20.** Find a quadratic with integral coefficients having roots $\dfrac{2+\sqrt{3}}{3}$ and $\dfrac{2-\sqrt{3}}{3}$.

Sum $= \dfrac{2+\sqrt{3}}{3} + \dfrac{2-\sqrt{3}}{3} = \dfrac{4}{3}$

Product $= \dfrac{(2+\sqrt{3})(2-\sqrt{3})}{9} = \dfrac{4-3}{9} = \dfrac{1}{9}$

$y = a\left(x^2 - \dfrac{4}{3}x + \dfrac{1}{9}\right)$

To clear fractions: let $a = 9$:

$$y = 9x^2 - 12x + 1$$

Key move: use sum and product from Vieta's, then scale $a$ to make coefficients integers.

---

**21.** Find $f(x) = ax^2 + bx + c$ with minimum $-9$ and zeros $\dfrac{1}{2}$ and $-\dfrac{5}{2}$.

Zeros give factored form: $f(x) = a\left(x - \dfrac{1}{2}\right)\left(x + \dfrac{5}{2}\right)$

Minimum is at vertex. Vertex $x$-coordinate is midpoint of zeros:

$$x_{\text{vertex}} = \frac{1/2 + (-5/2)}{2} = \frac{-2}{2} = -1$$

Minimum value is $-9$: $f(-1) = -9$.

$f(-1) = a\left(-1 - \dfrac{1}{2}\right)\left(-1 + \dfrac{5}{2}\right) = a\left(-\dfrac{3}{2}\right)\left(\dfrac{3}{2}\right) = a\left(-\dfrac{9}{4}\right) = -9$

$a = 4$

$$f(x) = 4\left(x - \frac{1}{2}\right)\left(x + \frac{5}{2}\right) = 4\left(x^2 + 2x - \frac{5}{4}\right) = 4x^2 + 8x - 5$$

Key move: vertex $x$-value is the midpoint of the two zeros. Plug in to find $a$.

---

**22.** Find the parabola with one root $-4$, axis of symmetry $x = 1$, range $y \geq -3$.

Axis $x = 1$ means the roots are symmetric about $x = 1$. Root $-4$ is $5$ units left of the axis, so the other root is $1 + 5 = 6$.

Range $y \geq -3$ means minimum is $-3$, so vertex is $(1, -3)$.

From vertex form: $y + 3 = a(x - 1)^2$

Plug in root $(6, 0)$: $0 + 3 = a(5)^2 = 25a \implies a = \dfrac{3}{25}$

$$y = \frac{3}{25}(x-1)^2 - 3$$

Key move: axis of symmetry is equidistant from both roots, so if one root is $r$ and axis is $x = h$, the other root is $2h - r$.

---

**23.** Find a quadratic with integral coefficients having roots $\dfrac{1+\sqrt{3}}{4}$ and $\dfrac{1-\sqrt{3}}{4}$.

Sum $= \dfrac{1+\sqrt{3}+1-\sqrt{3}}{4} = \dfrac{2}{4} = \dfrac{1}{2}$

Product $= \dfrac{(1+\sqrt{3})(1-\sqrt{3})}{16} = \dfrac{1-3}{16} = -\dfrac{2}{16} = -\dfrac{1}{8}$

$y = a\left(x^2 - \dfrac{1}{2}x - \dfrac{1}{8}\right)$

Let $a = 8$:

$$y = 8x^2 - 4x - 1$$

Check: $\Delta = 16 + 32 = 48 = 16 \cdot 3$, roots $= \dfrac{4 \pm \sqrt{48}}{16} = \dfrac{4 \pm 4\sqrt{3}}{16} = \dfrac{1 \pm \sqrt{3}}{4}$. ✓

Key move: irrational roots always come in conjugate pairs; their sum and product are rational.

---

**24.** Sum and product of roots of $3x^2 - 7x + 4 = 0$ (without solving).

Sum $= -\dfrac{b}{a} = -\dfrac{-7}{3} = \dfrac{7}{3}$

Product $= \dfrac{c}{a} = \dfrac{4}{3}$

Key move: Vieta's formulas give $r + s = -b/a$ and $rs = c/a$ directly from the coefficients.

---

**25.** Two positive real numbers with sum $7$ and product $11$.

First check if real: the numbers are roots of $x^2 - 7x + 11 = 0$.

$\Delta = 49 - 44 = 5 > 0$. Two distinct real roots.

$$x = \frac{7 \pm \sqrt{5}}{2}$$

Both values: $\dfrac{7+\sqrt{5}}{2} \approx 4.62$ and $\dfrac{7-\sqrt{5}}{2} \approx 2.38$. Both positive. ✓

Key move: use Vieta's in reverse — sum gives the $x$ coefficient, product gives the constant.

---

**26.** True or False: If $r, s$ are roots of $2x^2 - 5x + 3 = 0$, then $r + s = 5$ and $rs = 3$.

**False.** By Vieta's: $r + s = -\dfrac{-5}{2} = \dfrac{5}{2}$ and $rs = \dfrac{3}{2}$.

The student likely forgot to divide by $a = 2$. Vieta's formulas give $-b/a$ and $c/a$, not $-b$ and $c$.

Watch out: the formulas require dividing by the leading coefficient.

---

**27.** Rectangle of greatest area with perimeter $20$ cm.

Let width $= w$. Then $2w + 2l = 20 \implies l = 10 - w$.

$A = w(10 - w) = 10w - w^2 = -(w-5)^2 + 25$

Maximum area: $25$ cm² at $w = 5$, $l = 5$ cm.

The optimal rectangle is a square.

Key move: express area as a function of one variable, complete the square to find the vertex.

---

**28.** Maximum height of $h(t) = -16t^2 + 48t + 4$.

$t_{\text{vertex}} = -\dfrac{48}{2(-16)} = -\dfrac{48}{-32} = \dfrac{3}{2}$ seconds

$h\!\left(\dfrac{3}{2}\right) = -16\left(\dfrac{9}{4}\right) + 48\left(\dfrac{3}{2}\right) + 4 = -36 + 72 + 4 = 40$ feet

Maximum height: $40$ feet at $t = \dfrac{3}{2}$ seconds.

Key move: vertex $x$-value is $-b/(2a)$; always substitute back to find the actual max height.

---

**29.** Rectangle with length $4$ less than $4$ times the width, area $31$ cm².

Let width $= w$. Length $= 4w - 4$.

$w(4w-4) = 31 \implies 4w^2 - 4w - 31 = 0$

Quadratic formula: $w = \dfrac{4 \pm \sqrt{16 + 496}}{8} = \dfrac{4 \pm \sqrt{512}}{8} = \dfrac{4 \pm 16\sqrt{2}}{8} = \dfrac{1 \pm 2\sqrt{2} \cdot 2}{2}$

Actually: $\sqrt{512} = \sqrt{256 \cdot 2} = 16\sqrt{2}$

$w = \dfrac{4 + 16\sqrt{2}}{8} = \dfrac{1 + 4\sqrt{2}}{2} \approx \dfrac{1 + 5.657}{2} \approx 3.33$ cm

(The negative root is rejected since width must be positive.)

$l = 4(3.33) - 4 \approx 9.31$ cm

To the nearest hundredth: $w \approx 3.33$ cm, $l \approx 9.31$ cm.

Key move: set up the area equation with one variable, then apply the quadratic formula.

---

**30.** Farmer with $300$ m of fencing, river along one side.

Let $w$ = width (two sides), $l$ = length (one side). Constraint: $2w + l = 300 \implies l = 300 - 2w$.

$A = wl = w(300-2w) = 300w - 2w^2 = -2(w^2 - 150w)$

Complete the square: $A = -2(w - 75)^2 + 2 \cdot 75^2 = -2(w-75)^2 + 11250$

Maximum area: $11250$ m² at $w = 75$ m, $l = 150$ m.

Key move: the optimal split with one free side is always $l = 2w$, which allocates half the fencing to each dimension when accounting for the doubled side.
