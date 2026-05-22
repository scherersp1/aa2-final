# Unit 5: Conic Sections (Chapter 9)

---

## Distance and Midpoint Formulas

Before working with any conic, you need two foundational tools: the distance between two points and the midpoint of a segment.

The **distance formula** comes directly from the Pythagorean theorem. If you have two points $(x_1, y_1)$ and $(x_2, y_2)$, the distance between them is:

$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

The **midpoint formula** gives the point exactly halfway between two points:

$$M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)$$

**Example.** Find the midpoint and length of the segment with endpoints $(-11, -17)$ and $(-5, -13)$.

$$M = \left(\frac{-11 + (-5)}{2},\ \frac{-17 + (-13)}{2}\right) = \left(\frac{-16}{2},\ \frac{-30}{2}\right) = (-8, -15)$$

$$d = \sqrt{(-5 - (-11))^2 + (-13 - (-17))^2} = \sqrt{36 + 16} = \sqrt{52} = 2\sqrt{13}$$

This midpoint $(-8, -15)$ becomes the **center** of the circle whose diameter has those two endpoints — a technique you will use repeatedly.

---

## Circles

A circle is the set of all points in the plane that are a fixed distance $r$ (the radius) from a fixed point $(h, k)$ (the center). Applying the distance formula to a general point $(x, y)$:

$$\sqrt{(x-h)^2 + (y-k)^2} = r$$

Squaring both sides gives the **standard form of a circle**:

$$(x - h)^2 + (y - k)^2 = r^2$$

Reading off the center and radius is direct: $(h, k)$ is the center and $r = \sqrt{r^2}$.

### Writing circle equations from conditions

**Given center and radius** — substitute directly.

**Given center and a point on the circle** — use the distance formula to find $r^2$, then substitute.

> **Example.** Center $(-5, 2)$, point on circle $(-15, -2)$.
>
> $$r^2 = (-15 - (-5))^2 + (-2 - 2)^2 = (-10)^2 + (-4)^2 = 100 + 16 = 116$$
>
> Equation: $(x + 5)^2 + (y - 2)^2 = 116$

**Given center and tangent to an axis** — tangency to a vertical line $x = a$ means $r = |h - a|$; tangency to a horizontal line $y = b$ means $r = |k - b|$.

> **Example.** Center $(-8, 1)$, tangent to $x = -7$.
>
> The circle just touches $x = -7$, so the radius equals the horizontal distance from the center to that line: $r = |-8 - (-7)| = 1$.
>
> Equation: $(x + 8)^2 + (y - 1)^2 = 1$

**Given center and circumference** — use $C = 2\pi r$ to find $r$, then $r^2$.

> **Example.** Center $(6, -7)$, circumference $10\pi$.
>
> $10\pi = 2\pi r \Rightarrow r = 5 \Rightarrow r^2 = 25$
>
> Equation: $(x - 6)^2 + (y + 7)^2 = 25$

**Given endpoints of a diameter** — the midpoint is the center; the distance from center to either endpoint is $r$.

> **Example.** Endpoints $(-11, -17)$ and $(-5, -13)$.
>
> Center: $(-8, -15)$ (computed above). $r^2 = (2\sqrt{13})^2/4$... actually use distance from center to one endpoint:
>
> $r^2 = (-5 - (-8))^2 + (-13 - (-15))^2 = 9 + 4 = 13$
>
> Equation: $(x + 8)^2 + (y + 15)^2 = 13$

**Common mistakes with circles.** The most frequent error is forgetting to square the radius — writing $r$ instead of $r^2$ on the right side. Also watch sign conventions: the center of $(x + 3)^2 + (y - 2)^2 = 9$ is $(-3, 2)$, not $(3, 2)$.

---

## Parabolas (Conic Form)

A parabola is the set of all points equidistant from a fixed point called the **focus** and a fixed line called the **directrix**. This geometric definition leads to the conic form, which makes the focus and directrix explicit.

For a **vertical parabola** (opens up or down) with vertex $(h, k)$:

$$4c(y - k) = (x - h)^2$$

For a **horizontal parabola** (opens left or right) with vertex $(h, k)$:

$$4c(x - h) = (y - k)^2$$

The parameter $c$ is the **signed distance from vertex to focus**:
- Vertical: focus is at $(h,\ k + c)$; directrix is $y = k - c$
- Horizontal: focus is at $(h + c,\ k)$; directrix is $x = h - c$

When $c > 0$, the parabola opens **up** (vertical) or **right** (horizontal). When $c < 0$, it opens **down** (vertical) or **left** (horizontal).

**Connection to vertex form.** You already know $y = a(x-h)^2 + k$. Rewriting the conic form:

$$y - k = \frac{1}{4c}(x-h)^2 \implies a = \frac{1}{4c}$$

So $c = \dfrac{1}{4a}$. If $a = -1$, then $c = -\tfrac{1}{4}$ and the parabola opens down with focus $\tfrac{1}{4}$ unit below the vertex.

### Finding the equation from conditions

**Given vertex and a point it passes through (opens up/down).**

Start with $y - k = \dfrac{1}{4c}(x - h)^2$. Substitute the known point to solve for $\dfrac{1}{4c}$, then write the final equation.

> **Example.** Opens up or down, vertex $(4, -9)$, passes through $(6, -13)$.
>
> $$y + 9 = \frac{1}{4c}(x - 4)^2$$
>
> Substitute $(6, -13)$:
>
> $$-13 + 9 = \frac{1}{4c}(6 - 4)^2$$
>
> $$-4 = \frac{1}{4c}(4)$$
>
> $$-1 = \frac{1}{4c} \implies 4c = -1 \implies c = -\tfrac{1}{4}$$
>
> Final equation: $y + 9 = -1(x - 4)^2$

**Given vertex and focus (or directrix).**

$c$ = signed distance from vertex to focus (positive = up/right). Then write the equation.

> **Example.** Vertex $(-9, -4)$, focus $(-9, -33/8)$.
>
> Focus is below vertex ($-33/8 < -4 = -32/8$), so $c = -33/8 - (-32/8) = -1/8$.
>
> $4c = -1/2$, so: $y + 4 = -\tfrac{1}{2}(x + 9)^2$, or equivalently $y = -2(x+9)^2 - 4$.

**Horizontal parabola example.**

> **Example.** Graph $y^2 = -x - 5$.
>
> Rewrite: $x + 5 = -(y - 0)^2$, i.e., $x - (-5) = -1(y - 0)^2$.
>
> This is $4c(x - h) = (y - k)^2$ with $4c = -1$, so $c = -\tfrac{1}{4}$.
>
> Vertex: $(-5, 0)$. Opens left. Focus: $(-5 + (-\tfrac{1}{4}),\ 0) = (-\tfrac{21}{4}, 0)$. Directrix: $x = -5 - (-\tfrac{1}{4}) = -\tfrac{19}{4}$.

**Common mistakes.** Do not confuse the conic $c$ with the ellipse/hyperbola $c$. They are completely different quantities. In the parabola, $c$ is the signed focal distance from vertex to focus. In an ellipse, $c$ is the (positive) focal distance from center to focus, found from $c^2 = a^2 - b^2$.

---

## Ellipses

An ellipse is the set of all points in the plane where the **sum of the distances to two fixed points (the foci) is constant**. If the foci are at $(h \pm c, k)$ and the constant sum is $2a$, then the algebra produces the **standard form**:

$$\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$$

where $a > b > 0$ and $c^2 = a^2 - b^2$.

**Always:** the **larger denominator is $a^2$**, the semi-major axis. If $a^2$ is under $(x-h)^2$, the major axis is **horizontal**; if $a^2$ is under $(y-k)^2$, the major axis is **vertical**.

### Key features

| Feature | Horizontal major axis | Vertical major axis |
|---|---|---|
| Center | $(h, k)$ | $(h, k)$ |
| Vertices (ends of major axis) | $(h \pm a,\ k)$ | $(h,\ k \pm a)$ |
| Co-vertices (ends of minor axis) | $(h,\ k \pm b)$ | $(h \pm b,\ k)$ |
| Foci | $(h \pm c,\ k)$ | $(h,\ k \pm c)$ |
| $c^2$ | $a^2 - b^2$ | $a^2 - b^2$ |

**Focal radii property.** For any point $P$ on the ellipse, if $r_1$ and $r_2$ are the distances from $P$ to the two foci:

$$r_1 + r_2 = 2a$$

This is the defining geometric property of an ellipse, and it is used to write equations from conditions involving the foci and sum of focal radii.

### Examples

**Example 1: From general form to standard form.**

$49x^2 + 9y^2 - 196x - 245 = 0$

Group and factor:

$$49(x^2 - 4x) + 9y^2 = 245$$

$$49(x^2 - 4x + 4) + 9y^2 = 245 + 49(4)$$

$$49(x-2)^2 + 9y^2 = 441$$

Divide by 441:

$$\frac{(x-2)^2}{9} + \frac{y^2}{49} = 1$$

Here $a^2 = 49$ (under $y^2$) so the major axis is **vertical**. Center $(2, 0)$. $a = 7$, $b = 3$, $c^2 = 49 - 9 = 40$, $c = 2\sqrt{10}$. Vertices: $(2, 7)$ and $(2, -7)$. Co-vertices: $(5, 0)$ and $(-1, 0)$. Foci: $(2, 2\sqrt{10})$ and $(2, -2\sqrt{10})$.

**Example 2: From foci and sum of focal radii.**

> Find the equation of the ellipse having foci $(-3, 4)$ and $(9, 4)$ with sum of focal radii 14.

Step 1: $2a = 14 \Rightarrow a = 7 \Rightarrow a^2 = 49$.

Step 2: The foci share the same $y$-coordinate, so the major axis is horizontal. The center is the midpoint of the foci: $\left(\dfrac{-3+9}{2}, 4\right) = (3, 4)$. The focal distance $c$ = distance from center to either focus $= 9 - 3 = 6$, so $c^2 = 36$.

Step 3: $c^2 = a^2 - b^2 \Rightarrow 36 = 49 - b^2 \Rightarrow b^2 = 13$.

$$\frac{(x-3)^2}{49} + \frac{(y-4)^2}{13} = 1$$

**Example 3: From center, vertex, and focus.**

> Center $(6, 3)$, vertex $(15, 3)$, focus $(6 - 2\sqrt{14},\ 3)$.

Vertex at $(15, 3)$ with center $(6, 3)$: $a = 15 - 6 = 9$, so $a^2 = 81$. Since vertex and center share $y = 3$, the major axis is horizontal. The focus has $x$-coordinate $6 - 2\sqrt{14}$, so $c = 2\sqrt{14}$, $c^2 = 56$. Then $b^2 = 81 - 56 = 25$.

$$\frac{(x-6)^2}{81} + \frac{(y-3)^2}{25} = 1$$

**Common mistakes.** The most frequent error is putting the smaller denominator as $a^2$. Remember: $a^2$ is always the **larger** denominator. Also, $c^2 = a^2 - b^2$ for ellipses (not $+$). And foci are always **inside** the ellipse, between the two vertices — if your foci end up outside the vertices, you have made an error.

---

## Hyperbolas

A hyperbola is the set of all points where the **difference of the distances to two foci is constant**. If $|r_1 - r_2| = 2a$, the standard forms are:

**Horizontal hyperbola** (vertices on horizontal axis through center):

$$\frac{(x-h)^2}{a^2} - \frac{(y-k)^2}{b^2} = 1$$

**Vertical hyperbola** (vertices on vertical axis through center):

$$\frac{(y-k)^2}{a^2} - \frac{(x-h)^2}{b^2} = 1$$

The **positive term determines orientation**: positive $(x-h)^2$ term $\Rightarrow$ horizontal; positive $(y-k)^2$ term $\Rightarrow$ vertical.

For hyperbolas: $c^2 = a^2 + b^2$ (note the $+$, unlike ellipses).

### Key features

| Feature | Horizontal | Vertical |
|---|---|---|
| Center | $(h, k)$ | $(h, k)$ |
| Vertices | $(h \pm a,\ k)$ | $(h,\ k \pm a)$ |
| Foci | $(h \pm c,\ k)$ | $(h,\ k \pm c)$ |
| Asymptotes | $y - k = \pm\dfrac{b}{a}(x-h)$ | $y - k = \pm\dfrac{a}{b}(x-h)$ |

**Focal radii property.** For any point $P$ on the hyperbola, $|r_1 - r_2| = 2a$.

### Examples

**Example 1: From general form.**

$x^2 - 4y^2 - 2x - 16y - 11 = 0$

Group:

$$(x^2 - 2x) - 4(y^2 + 4y) = 11$$

Complete the square:

$$(x^2 - 2x + 1) - 4(y^2 + 4y + 4) = 11 + 1 - 16$$

$$(x-1)^2 - 4(y+2)^2 = -4$$

Divide by $-4$:

$$\frac{(y+2)^2}{1} - \frac{(x-1)^2}{4} = 1$$

Vertical hyperbola. Center $(1, -2)$. $a^2 = 1$ (under $y$), $b^2 = 4$. $c^2 = 1 + 4 = 5$, $c = \sqrt{5}$.

Vertices: $(1, -2 \pm 1)$ = $(1, -1)$ and $(1, -3)$.
Foci: $(1, -2 \pm \sqrt{5})$.
Asymptotes: $y + 2 = \pm\dfrac{1}{2}(x - 1)$ (use $\dfrac{a}{b} = \dfrac{1}{2}$ for vertical).

**Example 2: From foci and difference of focal radii.**

> Find the equation of the hyperbola with foci $(-3, -2)$ and $(-3, 8)$ and difference of focal radii 8.

Step 1: $2a = 8 \Rightarrow a = 4 \Rightarrow a^2 = 16$.

Step 2: Foci share $x = -3$, so the transverse axis is **vertical**. Center = midpoint of foci $= \left(-3,\ \dfrac{-2+8}{2}\right) = (-3, 3)$. Focal distance $c = 8 - 3 = 5$, so $c^2 = 25$.

Step 3: $c^2 = a^2 + b^2 \Rightarrow 25 = 16 + b^2 \Rightarrow b^2 = 9$.

$$\frac{(y-3)^2}{16} - \frac{(x+3)^2}{9} = 1$$

Asymptotes: $y - 3 = \pm\dfrac{4}{3}(x + 3)$.

**Example 3: From vertices and perimeter of central rectangle.**

The **central rectangle** has sides $2a$ and $2b$, so its perimeter $= 4a + 4b$. If vertices are $(10, -6)$ and $(-12, -6)$:

Center $= (-1, -6)$. $a = 11$ (half the distance between vertices). Perimeter $= 100 \Rightarrow 4(11) + 4b = 100 \Rightarrow 4b = 56 \Rightarrow b = 14$.

$$\frac{(x+1)^2}{121} - \frac{(y+6)^2}{196} = 1$$

**Common mistakes.** Confusing the asymptote slope formula: for a **horizontal** hyperbola it is $\pm\dfrac{b}{a}$; for a **vertical** hyperbola it is $\pm\dfrac{a}{b}$. Also, $c^2 = a^2 + b^2$ for hyperbolas — it equals $a^2 - b^2$ for ellipses. Do not mix them up.

---

## Classifying Conics from General Form

Any second-degree equation $Ax^2 + By^2 + Cx + Dy + E = 0$ can be classified before you complete the square, just by looking at the coefficients of $x^2$ and $y^2$:

| Condition | Conic |
|---|---|
| Only $x^2$ present (no $y^2$) | Parabola (opens up/down) |
| Only $y^2$ present (no $x^2$) | Parabola (opens left/right) |
| $A = B$ (both present, equal) | Circle |
| $A \neq B$, both same sign | Ellipse |
| $A$ and $B$ have opposite signs | Hyperbola |

Once you identify the type, complete the square in $x$ and $y$ to get standard form.

### Full example: completing the square for a hyperbola

$x^2 - 4y^2 - 2x - 16y - 11 = 0$ (worked above — result is a vertical hyperbola centered at $(1, -2)$).

### Full example: an ellipse from general form

$16x^2 + 25y^2 + 32x - 100y - 284 = 0$

Both squared terms present with different positive coefficients $\Rightarrow$ ellipse.

$$16(x^2 + 2x) + 25(y^2 - 4y) = 284$$

$$16(x^2 + 2x + 1) + 25(y^2 - 4y + 4) = 284 + 16 + 100$$

$$16(x+1)^2 + 25(y-2)^2 = 400$$

$$\frac{(x+1)^2}{25} + \frac{(y-2)^2}{16} = 1$$

$a^2 = 25$ (horizontal major axis). Center $(-1, 2)$. $a = 5$, $b = 4$, $c^2 = 9$, $c = 3$. Vertices: $(4, 2)$ and $(-6, 2)$. Foci: $(2, 2)$ and $(-4, 2)$.

### Example with a parabola from general form

$x^2 + y + 12x + 34 = 0$ — only $x^2$ present, so a vertical parabola.

$$x^2 + 12x = -y - 34$$

$$(x^2 + 12x + 36) = -y - 34 + 36$$

$$(x + 6)^2 = -y + 2$$

$$y = -(x+6)^2 + 2$$

Vertex $(-6, 2)$. Here $\dfrac{1}{4c} = -1$, so $c = -\tfrac{1}{4}$. Focus $(-6,\ 2 - \tfrac{1}{4}) = (-6,\ \tfrac{7}{4})$.

---

## Writing Equations from Geometric Conditions

Several types of problems ask you to construct the equation from verbal descriptions. The key is to extract the parameters $(h, k)$, $a$, $b$, and $c$ from the given information.

**For ellipses:**
- Foci tell you $c$ and the orientation (horizontal vs. vertical axis).
- Vertices tell you $a$ and the center.
- Sum of focal radii = $2a$.
- Then $b^2 = a^2 - c^2$.

**For hyperbolas:**
- Foci tell you $c$ and orientation.
- Vertices tell you $a$ and center.
- Difference of focal radii = $2a$.
- Then $b^2 = c^2 - a^2$.

**For parabolas:**
- Vertex is $(h, k)$.
- $c$ = signed distance from vertex to focus.
- Directrix is on the opposite side of the vertex from the focus.
- If a point on the parabola is given, substitute to find $\dfrac{1}{4c}$.

---

## Quadratic Systems (Intersecting Conics)

To find intersection points of two conic equations, use **substitution**:

1. Solve one equation for a single variable (prefer one that doesn't require solving a quadratic, or use the simpler equation first).
2. Substitute into the second equation.
3. Solve the resulting equation (often quadratic or quartic — factor or use the quadratic formula).
4. Back-substitute to find the other coordinate.

### Example 1: Line and conic

System:
$$4x^2 + y^2 = 25 \qquad 2x + y = -1$$

From the linear equation: $y = -1 - 2x$. Substitute:

$$4x^2 + (-1-2x)^2 = 25$$

$$4x^2 + 1 + 4x + 4x^2 = 25$$

$$8x^2 + 4x + 1 = 25$$

$$8x^2 + 4x - 24 = 0$$

$$2x^2 + x - 6 = 0$$

$$2x^2 + 4x - 3x - 6 = 0$$

$$2x(x+2) - 3(x+2) = 0$$

$$(2x-3)(x+2) = 0$$

$$x = \tfrac{3}{2} \text{ or } x = -2$$

Back-substitute: $x = \tfrac{3}{2} \Rightarrow y = -1 - 3 = -4$. $x = -2 \Rightarrow y = -1 + 4 = 3$.

Solutions: $\left(\tfrac{3}{2},\ -4\right)$ and $(-2, 3)$.

### Example 2: Two conics — subtract to eliminate

System:
$$x^2 + y^2 + 2x - 23y - 143 = 0 \qquad x^2 + 10y^2 + 2x + 58y + 37 = 0$$

Subtract the first from the second:

$$9y^2 + 81y + 180 = 0$$

$$y^2 + 9y + 20 = 0$$

$$(y+4)(y+5) = 0$$

$y = -4$ or $y = -5$. Substitute each back into the first equation to find the corresponding $x$-values.

### Example 3: Parabola and line

System:
$$-2y^2 + 33x - y + 72 = 0 \qquad -3x + y - 4 = 0$$

From the linear equation: $y = 3x + 4$. Substitute into the first:

$$-2(3x+4)^2 + 33x - (3x+4) + 72 = 0$$

$$-2(9x^2 + 24x + 16) + 33x - 3x - 4 + 72 = 0$$

$$-18x^2 - 48x - 32 + 30x + 68 = 0$$

$$-18x^2 - 18x + 36 = 0$$

$$x^2 + x - 2 = 0$$

$$(x+2)(x-1) = 0$$

$x = -2 \Rightarrow y = 3(-2)+4 = -2$. $x = 1 \Rightarrow y = 3(1)+4 = 7$.

Solutions: $(-2, -2)$ and $(1, 7)$.

**Common mistake with systems.** When you subtract two quadratic equations to eliminate $x^2$, you must subtract the **entire** equation, including all constant terms. Errors in signs when distributing the subtraction are the most common source of wrong answers.
