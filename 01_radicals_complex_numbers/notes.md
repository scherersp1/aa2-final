# Unit 1: Radicals and Complex Numbers

## Rational Exponents and Radicals

The connection between radicals and exponents is this: $\sqrt[n]{a^m} = a^{m/n}$. This lets you move freely between the two notations, and you'll use it constantly. A square root is $a^{1/2}$, a cube root is $a^{1/3}$, and $\sqrt[4]{x^3} = x^{3/4}$.

Going the other way: $a^{m/n} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$. Both interpretations are valid — take the root first then the power, or take the power first then the root. Usually taking the root first keeps the numbers smaller.

**Example.** Simplify $27^{2/3}$.

$$27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$$

Alternatively: $\sqrt[3]{27^2} = \sqrt[3]{729} = 9$. Same answer, much messier arithmetic. Take the root first.

**Example.** Rewrite $\sqrt[5]{x^4 y^2}$ using rational exponents.

$$\sqrt[5]{x^4 y^2} = x^{4/5} y^{2/5}$$

---

## Simplifying Radical Expressions

A radical $\sqrt[n]{a}$ is simplified when no factor under the radical sign is a perfect $n$th power (other than 1). To simplify, factor out perfect powers.

**For square roots:** pull out pairs. $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$.

**For cube roots:** pull out triples. $\sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = 3\sqrt[3]{2}$.

**Example.** Simplify $\sqrt{72}$.

$$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$$

**Example.** Simplify $\sqrt[3]{250}$.

$$\sqrt[3]{250} = \sqrt[3]{125 \cdot 2} = 5\sqrt[3]{2}$$

**Example.** Simplify $\sqrt{48x^5y^3}$.

$$\sqrt{48x^5y^3} = \sqrt{16x^4y^2 \cdot 3xy} = 4x^2y\sqrt{3xy}$$

Factor strategy: pull out the largest perfect square from each piece. $48 = 16 \cdot 3$, $x^5 = x^4 \cdot x$, $y^3 = y^2 \cdot y$. Pairs leave the root; leftover singles stay inside.

---

## Product and Quotient Rules

The product rule: $\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{ab}$, but only when the index is the same.

The quotient rule: $\sqrt[n]{\dfrac{a}{b}} = \dfrac{\sqrt[n]{a}}{\sqrt[n]{b}}$, with $b \neq 0$.

These go both directions — you can split a radical into factors, or combine separate radicals into one.

**Example.** Multiply and simplify: $\sqrt{6} \cdot \sqrt{15}$.

$$\sqrt{6} \cdot \sqrt{15} = \sqrt{90} = \sqrt{9 \cdot 10} = 3\sqrt{10}$$

**Example.** Simplify $\dfrac{\sqrt{48}}{\sqrt{3}}$.

$$\frac{\sqrt{48}}{\sqrt{3}} = \sqrt{\frac{48}{3}} = \sqrt{16} = 4$$

**Common mistake:** $\sqrt{a} \cdot \sqrt[3]{b} \neq \sqrt[3]{ab}$ — you cannot multiply radicals with different indices directly. You'd need to convert to rational exponent form first.

---

## Adding and Subtracting Radicals

You can only add or subtract like radicals — same index and same radicand. This is exactly like combining like terms.

$$3\sqrt{5} + 7\sqrt{5} = 10\sqrt{5}$$
$$4\sqrt[3]{2} - \sqrt[3]{2} = 3\sqrt[3]{2}$$

When the radicands look different, try simplifying first. Sometimes unlike-looking terms turn into like terms.

**Example.** Simplify $\sqrt{12} + \sqrt{75}$.

$$\sqrt{12} + \sqrt{75} = 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}$$

**Example.** Simplify $\sqrt[3]{16} - 2\sqrt[3]{54}$.

$$\sqrt[3]{16} - 2\sqrt[3]{54} = 2\sqrt[3]{2} - 2 \cdot 3\sqrt[3]{2} = 2\sqrt[3]{2} - 6\sqrt[3]{2} = -4\sqrt[3]{2}$$

**Common mistake:** $\sqrt{2} + \sqrt{3} \neq \sqrt{5}$. Radicals don't add like that — you can verify by decimal approximation.

---

## Multiplying Radical Expressions

Use the distributive property and FOIL exactly as with polynomial multiplication, then simplify.

**Example.** Expand $\sqrt{3}\left(\sqrt{6} + 2\sqrt{3}\right)$.

$$\sqrt{3} \cdot \sqrt{6} + \sqrt{3} \cdot 2\sqrt{3} = \sqrt{18} + 2 \cdot 3 = 3\sqrt{2} + 6$$

**Example.** Expand $\left(\sqrt{5} + \sqrt{2}\right)\left(\sqrt{5} - \sqrt{2}\right)$.

This is a difference of squares: $(a+b)(a-b) = a^2 - b^2$.

$$\left(\sqrt{5}\right)^2 - \left(\sqrt{2}\right)^2 = 5 - 2 = 3$$

This is the key pattern behind rationalizing denominators.

**Example.** Expand $\left(2\sqrt{3} - 1\right)^2$.

$$= \left(2\sqrt{3}\right)^2 - 2 \cdot 2\sqrt{3} \cdot 1 + 1^2 = 12 - 4\sqrt{3} + 1 = 13 - 4\sqrt{3}$$

---

## Rationalizing the Denominator

A simplified radical expression has no radicals in the denominator.

**Monomial denominator:** multiply numerator and denominator by the radical.

**Example.** Rationalize $\dfrac{3}{\sqrt{5}}$.

$$\frac{3}{\sqrt{5}} \cdot \frac{\sqrt{5}}{\sqrt{5}} = \frac{3\sqrt{5}}{5}$$

**Example.** Rationalize $\dfrac{4}{\sqrt[3]{2}}$.

$$\frac{4}{\sqrt[3]{2}} \cdot \frac{\sqrt[3]{4}}{\sqrt[3]{4}} = \frac{4\sqrt[3]{4}}{\sqrt[3]{8}} = \frac{4\sqrt[3]{4}}{2} = 2\sqrt[3]{4}$$

For cube roots, you need to complete the cube under the radical: $\sqrt[3]{2} \cdot \sqrt[3]{4} = \sqrt[3]{8} = 2$.

**Binomial denominator:** multiply by the conjugate. The conjugate of $a + \sqrt{b}$ is $a - \sqrt{b}$, and their product is $a^2 - b$, which contains no radicals.

**Example.** Rationalize $\dfrac{5}{3 + \sqrt{2}}$.

$$\frac{5}{3+\sqrt{2}} \cdot \frac{3-\sqrt{2}}{3-\sqrt{2}} = \frac{5(3-\sqrt{2})}{9 - 2} = \frac{15 - 5\sqrt{2}}{7}$$

**Example.** Rationalize $\dfrac{\sqrt{5} + \sqrt{3}}{\sqrt{5} - \sqrt{3}}$.

$$\frac{\sqrt{5}+\sqrt{3}}{\sqrt{5}-\sqrt{3}} \cdot \frac{\sqrt{5}+\sqrt{3}}{\sqrt{5}+\sqrt{3}} = \frac{\left(\sqrt{5}+\sqrt{3}\right)^2}{5-3} = \frac{8 + 2\sqrt{15}}{2} = 4 + \sqrt{15}$$

---

## Radical Equations

To solve a radical equation, isolate the radical on one side, then raise both sides to the appropriate power to eliminate it. If there are two radicals, isolate one, raise both sides, then isolate the remaining radical and raise again.

**Always check for extraneous solutions.** Squaring both sides can introduce solutions that don't satisfy the original equation. Extraneous solutions are not mistakes in algebra — they're a structural consequence of squaring, which loses sign information.

**Example.** Solve $\sqrt{x+5} = 3$.

$$\left(\sqrt{x+5}\right)^2 = 3^2 \implies x + 5 = 9 \implies x = 4$$

Check: $\sqrt{4+5} = \sqrt{9} = 3$. ✓

**Example.** Solve $\sqrt{2x+1} = x - 1$.

Square both sides: $2x + 1 = (x-1)^2 = x^2 - 2x + 1$

$$0 = x^2 - 4x \implies 0 = x(x-4) \implies x = 0 \text{ or } x = 4$$

Check $x = 0$: $\sqrt{1} = 0 - 1 = -1$. False — extraneous.

Check $x = 4$: $\sqrt{9} = 4 - 1 = 3$. True. ✓

Solution: $x = 4$ only.

**Example.** Solve $\sqrt{x+4} - \sqrt{x-1} = 1$.

Isolate one radical: $\sqrt{x+4} = 1 + \sqrt{x-1}$

Square: $x + 4 = 1 + 2\sqrt{x-1} + (x-1)$

$$x + 4 = x + 2\sqrt{x-1} \implies 4 = 2\sqrt{x-1} \implies 2 = \sqrt{x-1}$$

$$4 = x - 1 \implies x = 5$$

Check: $\sqrt{9} - \sqrt{4} = 3 - 2 = 1$. ✓

---

## Rational and Irrational Numbers

A rational number is any number that can be written as $\dfrac{p}{q}$ where $p$ and $q$ are integers and $q \neq 0$. Rationals include all integers, all terminating decimals, and all repeating decimals.

An irrational number cannot be expressed as a ratio of integers. Its decimal expansion is non-terminating and non-repeating. $\sqrt{2}$, $\pi$, $\sqrt[3]{5}$ are irrational.

Whether $\sqrt{n}$ is rational: if $n$ is a perfect square, $\sqrt{n}$ is rational. Otherwise it's irrational. $\sqrt{4} = 2$ (rational), $\sqrt{5}$ (irrational).

---

## The Imaginary Unit and Complex Numbers

For any real number $a \geq 0$: $\sqrt{-a} = i\sqrt{a}$, where $i = \sqrt{-1}$.

The key facts about $i$:

$$i = \sqrt{-1}, \quad i^2 = -1, \quad i^3 = -i, \quad i^4 = 1$$

The powers of $i$ cycle with period 4. To find $i^n$ for large $n$, divide $n$ by 4 and use the remainder:

- Remainder 1: $i^n = i$
- Remainder 2: $i^n = -1$
- Remainder 3: $i^n = -i$
- Remainder 0: $i^n = 1$

**Example.** Simplify $i^{47}$.

$47 = 4 \cdot 11 + 3$, so remainder is 3: $i^{47} = i^3 = -i$.

**Example.** Simplify $i^{100}$.

$100 = 4 \cdot 25 + 0$, so remainder is 0: $i^{100} = 1$.

A **complex number** has the form $a + bi$ where $a, b \in \mathbb{R}$. The number $a$ is the real part and $b$ is the imaginary part. When $b = 0$, the number is purely real. When $a = 0$, it is purely imaginary.

**Example.** Simplify $\sqrt{-18}$.

$$\sqrt{-18} = i\sqrt{18} = i \cdot 3\sqrt{2} = 3i\sqrt{2}$$

---

## Arithmetic with Complex Numbers

**Addition and subtraction:** combine real parts with real parts, imaginary parts with imaginary parts.

$$(3 + 5i) + (1 - 2i) = 4 + 3i$$

$$(7 - 3i) - (2 + i) = 5 - 4i$$

**Multiplication:** use FOIL, then replace $i^2$ with $-1$.

**Example.** Multiply $(3 + 4i)(2 - i)$.

$$= 6 - 3i + 8i - 4i^2 = 6 + 5i - 4(-1) = 6 + 5i + 4 = 10 + 5i$$

**Example.** Multiply $(5 + 2i)(5 - 2i)$.

$$= 25 - 4i^2 = 25 + 4 = 29$$

This is always real — the product of a complex number with its conjugate gives a real number. Specifically, $(a+bi)(a-bi) = a^2 + b^2$.

---

## Complex Conjugates and Division

The **complex conjugate** of $a + bi$ is $a - bi$. Their product is $a^2 + b^2$, always a positive real number (assuming the complex number is nonzero).

To divide complex numbers, multiply numerator and denominator by the conjugate of the denominator. This eliminates the imaginary part from the denominator.

**Example.** Compute $\dfrac{2 + 3i}{1 - 2i}$.

$$\frac{2+3i}{1-2i} \cdot \frac{1+2i}{1+2i} = \frac{(2+3i)(1+2i)}{1+4} = \frac{2+4i+3i+6i^2}{5} = \frac{2+7i-6}{5} = \frac{-4+7i}{5} = -\frac{4}{5} + \frac{7}{5}i$$

**Example.** Compute $\dfrac{5}{3i}$.

$$\frac{5}{3i} \cdot \frac{-3i}{-3i} = \frac{-15i}{9} = -\frac{5i}{3}$$

Or equivalently, multiply by $\dfrac{i}{i}$: $\dfrac{5}{3i} \cdot \dfrac{i}{i} = \dfrac{5i}{3i^2} = \dfrac{5i}{-3} = -\dfrac{5i}{3}$.

**Example.** Compute $\dfrac{4 - 2i}{3 + i}$.

$$\frac{4-2i}{3+i} \cdot \frac{3-i}{3-i} = \frac{(4-2i)(3-i)}{9+1} = \frac{12-4i-6i+2i^2}{10} = \frac{12-10i-2}{10} = \frac{10-10i}{10} = 1 - i$$

**Common mistake:** when multiplying $(a+bi)(a+bi)$ by mistake instead of $(a+bi)(a-bi)$, you don't get a real number. Always use the conjugate (opposite sign on the imaginary part) for the denominator.
