# Unit 2: Quadratic Functions

## Completing the Square

Any quadratic $x^2 + bx$ can be made into a perfect square trinomial by adding $\left(\dfrac{b}{2}\right)^2$:

$$x^2 + bx + \left(\frac{b}{2}\right)^2 = \left(x + \frac{b}{2}\right)^2$$

This is the technique of **completing the square**, and it's used to solve quadratics, derive the quadratic formula, and convert between forms.

**To solve $ax^2 + bx + c = 0$ by completing the square:**

1. If $a \neq 1$, divide everything by $a$
2. Move the constant to the right side
3. Add $\left(\dfrac{b}{2}\right)^2$ to both sides
4. Factor the left side as a perfect square
5. Take the square root of both sides (remember $\pm$)
6. Solve for $x$

**Example.** Solve $x^2 - 6x + 5 = 0$ by completing the square.

Move constant: $x^2 - 6x = -5$

Add $\left(\dfrac{-6}{2}\right)^2 = 9$ to both sides: $x^2 - 6x + 9 = 4$

Factor: $(x - 3)^2 = 4$

Take square root: $x - 3 = \pm 2$

$$x = 5 \quad \text{or} \quad x = 1$$

**Example.** Solve $\dfrac{1}{2}y^2 - 3y - 2 = 0$ by completing the square.

Multiply through by 2: $y^2 - 6y - 4 = 0$

Move constant: $y^2 - 6y = 4$

Add $9$: $y^2 - 6y + 9 = 13$

$(y - 3)^2 = 13$

$$y = 3 \pm \sqrt{13}$$

**Common mistake:** when $a \neq 1$, you must divide through by $a$ before completing the square. You cannot complete the square with a leading coefficient.

---

## The Quadratic Formula

Completing the square on the general equation $ax^2 + bx + c = 0$ produces a formula for the roots:

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

This works for every quadratic, regardless of whether it factors nicely. Know it cold.

**Example.** Solve $4x^2 - 3x + 2 = 0$ using the quadratic formula.

$a = 4$, $b = -3$, $c = 2$:

$$x = \frac{3 \pm \sqrt{9 - 32}}{8} = \frac{3 \pm \sqrt{-23}}{8} = \frac{3 \pm i\sqrt{23}}{8}$$

The roots are complex: $x = \dfrac{3}{8} \pm \dfrac{\sqrt{23}}{8}i$.

**Example.** Solve $2x^2 + 8x + 10 = 0$.

$a = 2$, $b = 8$, $c = 10$:

$$x = \frac{-8 \pm \sqrt{64 - 80}}{4} = \frac{-8 \pm \sqrt{-16}}{4} = \frac{-8 \pm 4i}{4} = -2 \pm i$$

---

## The Discriminant

The expression $b^2 - 4ac$ is called the **discriminant**. Its sign tells you the nature of the roots before you solve:

| Discriminant | Number and type of roots |
|---|---|
| $b^2 - 4ac > 0$ | Two distinct real roots |
| $b^2 - 4ac = 0$ | One real root (a double root) |
| $b^2 - 4ac < 0$ | Two complex conjugate roots (no real roots) |

**Example.** Determine the nature of the roots of $5x^2 + 7x + 2 = 0$ without solving.

$b^2 - 4ac = 49 - 40 = 9 > 0$. Two distinct real roots.

**Example.** Find all values of $k$ such that $2x^2 + kx + 3 = 0$ has a double root.

For a double root: $b^2 - 4ac = 0$:

$$k^2 - 24 = 0 \implies k = \pm\sqrt{24} = \pm 2\sqrt{6}$$

**Reading the discriminant from a graph:** if the parabola crosses the $x$-axis twice, discriminant is positive. If it touches at exactly one point (vertex on $x$-axis), discriminant is zero. If it doesn't touch the $x$-axis at all, discriminant is negative.

---

## Equations in Quadratic Form

Some equations aren't quadratics themselves, but become quadratic after a substitution. The key is recognizing the pattern: three terms where the middle exponent is half the first.

The substitution $u = (\text{expression})$ converts a disguised quadratic into a standard one.

**Example.** Solve $x^4 + 5x^2 - 36 = 0$.

Let $u = x^2$. The equation becomes $u^2 + 5u - 36 = 0$.

Factor: $(u + 9)(u - 4) = 0$

$u = -9$ or $u = 4$

Back-substitute: $x^2 = -9 \implies x = \pm 3i$, or $x^2 = 4 \implies x = \pm 2$.

All four solutions: $x = 2, -2, 3i, -3i$.

**Example.** Solve $(x^2 - x)^2 - 5(x^2 - x) - 6 = 0$.

Let $u = x^2 - x$. The equation becomes $u^2 - 5u - 6 = 0$.

Factor: $(u - 6)(u + 1) = 0$

$u = 6$ or $u = -1$

Back-substitute:
- $x^2 - x = 6 \implies x^2 - x - 6 = 0 \implies (x-3)(x+2) = 0 \implies x = 3, -2$
- $x^2 - x = -1 \implies x^2 - x + 1 = 0 \implies x = \dfrac{1 \pm \sqrt{-3}}{2} = \dfrac{1 \pm i\sqrt{3}}{2}$

**Example.** Solve $x^{-2} - 2x^{-1} - 1 = 0$.

Let $u = x^{-1}$. The equation becomes $u^2 - 2u - 1 = 0$.

Quadratic formula: $u = \dfrac{2 \pm \sqrt{4+4}}{2} = 1 \pm \sqrt{2}$

Back-substitute: $\dfrac{1}{x} = 1 \pm \sqrt{2}$, so $x = \dfrac{1}{1 \pm \sqrt{2}} = \dfrac{1 \pm \sqrt{2}}{-1}$ (after rationalizing)

Actually $x = \dfrac{1}{1+\sqrt{2}} \cdot \dfrac{1-\sqrt{2}}{1-\sqrt{2}} = \dfrac{1-\sqrt{2}}{-1} = -1 + \sqrt{2}$ and $x = -1 - \sqrt{2}$.

---

## Vertex Form of a Parabola

The **vertex form** of a quadratic function is:

$$y = a(x - h)^2 + k$$

The vertex is at $(h, k)$. When $a > 0$, the parabola opens upward (minimum at vertex). When $a < 0$, it opens downward (maximum at vertex). The larger $|a|$ is, the narrower the parabola.

**Converting from standard form $y = ax^2 + bx + c$ to vertex form:**

Complete the square, or use the vertex formulas:
$$x_{\text{vertex}} = -\frac{b}{2a}, \qquad y_{\text{vertex}} = f\!\left(-\frac{b}{2a}\right)$$

**Example.** Rewrite $y = x^2 - 4x + 7$ in vertex form.

Complete the square: $y = (x^2 - 4x + 4) + 3 = (x-2)^2 + 3$

Vertex: $(2, 3)$, opens upward.

**Example.** Rewrite $f(x) = 2x^2 - 4x + 1$ in vertex form.

$x_{\text{vertex}} = -\dfrac{-4}{2(2)} = 1$

$y_{\text{vertex}} = 2(1)^2 - 4(1) + 1 = -1$

Vertex form: $f(x) + 1 = 2(x-1)^2$, i.e., $f(x) = 2(x-1)^2 - 1$.

Alternatively, complete the square: factor 2 from the first two terms:

$y = 2(x^2 - 2x) + 1 = 2(x^2 - 2x + 1 - 1) + 1 = 2(x-1)^2 - 2 + 1 = 2(x-1)^2 - 1$

---

## Graphing Parabolas

A complete graph of $y = ax^2 + bx + c$ includes:
- **Vertex**: the turning point, at $\left(-\dfrac{b}{2a},\ f\!\left(-\dfrac{b}{2a}\right)\right)$
- **Axis of symmetry**: the vertical line $x = -\dfrac{b}{2a}$
- **$y$-intercept**: set $x = 0$, giving $(0, c)$
- **$x$-intercepts (zeros)**: solve $ax^2 + bx + c = 0$ (may be 0, 1, or 2 real solutions)
- **Direction**: up if $a > 0$, down if $a < 0$
- **Domain**: all real numbers
- **Range**: $y \geq k$ if $a > 0$; $y \leq k$ if $a < 0$

**Reading coefficient signs from a graph:** given the graph of $y = ax^2 + bx + c$:
- Sign of $a$: positive if opens up, negative if opens down
- Sign of $c$: this is the $y$-intercept; positive if graph crosses $y$-axis above origin, negative if below, zero if passes through origin
- Sign of $b$: use $x_{\text{vertex}} = -b/(2a)$. If vertex is to the right of the $y$-axis and $a > 0$, then $-b/(2a) > 0$ means $b < 0$.
- Sign of $b^2 - 4ac$: positive if two $x$-intercepts, zero if one, negative if none

**Example.** Graph $G(x) = 2 - \dfrac{1}{2}(x+1)^2$.

This is already in vertex form with $h = -1$, $k = 2$, $a = -\dfrac{1}{2}$.

Vertex: $(-1, 2)$. Opens downward (maximum). Domain: all reals. Range: $G(x) \leq 2$.

Zeros: set $G(x) = 0$: $2 - \dfrac{1}{2}(x+1)^2 = 0 \implies (x+1)^2 = 4 \implies x+1 = \pm 2 \implies x = 1$ or $x = -3$.

**Example.** Graph $H(x) = \dfrac{1}{2}(3x-2)(3x-4)$.

Zeros: $x = \dfrac{2}{3}$ and $x = \dfrac{4}{3}$.

Vertex $x$-coordinate: midpoint of zeros $= \dfrac{2/3 + 4/3}{2} = 1$.

$H(1) = \dfrac{1}{2}(1)(-1) = -\dfrac{1}{2}$. Vertex: $\left(1, -\dfrac{1}{2}\right)$.

Range: $H(x) \geq -\dfrac{1}{2}$.

---

## Writing Quadratic Equations from Given Information

**From roots $r$ and $s$:** $y = a(x - r)(x - s)$ for any nonzero $a$. If an additional point is given, substitute it to find $a$.

**From vertex $(h, k)$ and a point:** $y - k = a(x-h)^2$; substitute the point to find $a$.

**From roots using Vieta's formulas:** $y = a(x^2 - (\text{sum})x + (\text{product}))$.

**Example.** Find a quadratic with $y$-intercept $2$, $x$-intercepts $1$ and $5$.

Start: $y = a(x-1)(x-5)$

Plug in $(0, 2)$: $2 = a(-1)(-5) = 5a \implies a = \dfrac{2}{5}$

$$y = \frac{2}{5}(x-1)(x-5) = \frac{2}{5}(x^2 - 6x + 5) = \frac{2}{5}x^2 - \frac{12}{5}x + 2$$

**Example.** Find a quadratic with roots $\dfrac{-\sqrt{5}}{2}$ and $\dfrac{\sqrt{5}}{2}$.

Sum $= 0$, product $= -\dfrac{5}{4}$.

$y = a\left(x^2 - 0 \cdot x + \left(-\dfrac{5}{4}\right)\right) = a\left(x^2 - \dfrac{5}{4}\right)$

If $a = 4$: $y = 4x^2 - 5$ (integer coefficients).

**Example.** Find a quadratic with roots $\dfrac{2+\sqrt{3}}{3}$ and $\dfrac{2-\sqrt{3}}{3}$.

Sum $= \dfrac{4}{3}$, product $= \dfrac{4 - 3}{9} = \dfrac{1}{9}$.

$y = a\left(x^2 - \dfrac{4}{3}x + \dfrac{1}{9}\right)$

To get integer coefficients, let $a = 9$: $y = 9x^2 - 12x + 1$.

**Example.** Find the equation of a parabola with one root $-4$, axis of symmetry $x = 1$, and range $y \geq -3$.

Axis of symmetry at $x = 1$: if one root is $-4$, the other root is the reflection across $x = 1$. Distance from $-4$ to $1$ is $5$, so the other root is $1 + 5 = 6$.

Range $y \geq -3$ means minimum value is $-3$, so vertex is $(1, -3)$.

$y = a(x+4)(x-6)$. Plug in vertex $(1,-3)$: $-3 = a(5)(-5) = -25a \implies a = \dfrac{3}{25}$.

Or from vertex form: $y + 3 = a(x-1)^2$. Plug in $x = -4$, $y = 0$: $3 = 25a \implies a = \dfrac{3}{25}$.

---

## Vieta's Formulas

If $r$ and $s$ are the roots of $ax^2 + bx + c = 0$, then:

$$r + s = -\frac{b}{a} \qquad \text{and} \qquad rs = \frac{c}{a}$$

These let you find information about the roots without actually solving, and let you write a quadratic given its roots.

**Derivation:** since $r$ and $s$ are roots, $ax^2 + bx + c = a(x-r)(x-s) = a(x^2 - (r+s)x + rs)$. Match coefficients.

**Example.** The roots of $3x^2 - 7x + 4 = 0$ have sum $\dfrac{7}{3}$ and product $\dfrac{4}{3}$, without solving.

**Example.** Two positive real numbers have sum $7$ and product $11$. Find them.

They are roots of $x^2 - 7x + 11 = 0$ (sum gives coefficient of $x$, product gives constant).

$$x = \frac{7 \pm \sqrt{49 - 44}}{2} = \frac{7 \pm \sqrt{5}}{2}$$

The numbers are $\dfrac{7 + \sqrt{5}}{2}$ and $\dfrac{7 - \sqrt{5}}{2}$.

**Example.** Find a quadratic with integral coefficients having roots $\dfrac{1+\sqrt{3}}{4}$ and $\dfrac{1-\sqrt{3}}{4}$.

Sum $= \dfrac{2}{4} = \dfrac{1}{2}$. Product $= \dfrac{1 - 3}{16} = -\dfrac{1}{8}$.

$y = a\left(x^2 - \dfrac{1}{2}x - \dfrac{1}{8}\right)$

Let $a = 8$: $y = 8x^2 - 4x - 1$. Integral coefficients. ✓

---

## Optimization (Maximum and Minimum Problems)

When a quantity is modeled by a quadratic, its maximum or minimum value occurs at the vertex.

- If $a > 0$: minimum value is $k$ at $x = h$
- If $a < 0$: maximum value is $k$ at $x = h$

**Approach:** write the quantity as a function of one variable, identify it's quadratic, find the vertex.

**Example.** Find the dimensions of a rectangle of greatest area whose perimeter is $20$ cm.

Let width $= w$. Then length $= 10 - w$ (since $2w + 2l = 20$).

Area $= w(10 - w) = 10w - w^2 = -(w^2 - 10w)$

Complete the square: $A = -(w^2 - 10w + 25) + 25 = -(w-5)^2 + 25$

Maximum area is $25$ cm² when $w = 5$ cm. The rectangle is a square: $5 \times 5$.

**Example.** A ball is thrown upward from a height of $6$ feet with initial velocity $64$ ft/s. Its height is $h(t) = -16t^2 + 64t + 6$.

Maximum height: $t_{\text{vertex}} = -\dfrac{64}{2(-16)} = 2$ seconds.

$h(2) = -16(4) + 64(2) + 6 = -64 + 128 + 6 = 70$ feet.

**Example.** A rancher has $240$ m of fencing to enclose a rectangular area against a barn wall (one side doesn't need fence). Find the maximum area.

Let $w$ be the width (two sides) and $l$ the length (one side against barn).

Constraint: $2w + l = 240 \implies l = 240 - 2w$.

Area $= wl = w(240 - 2w) = 240w - 2w^2 = -2(w^2 - 120w)$

Vertex at $w = 60$: maximum area $= -2(60-60)^2 + ?$

$A = -2(w-60)^2 + 7200$. Maximum area is $7200$ m² when $w = 60$ m, $l = 120$ m.
