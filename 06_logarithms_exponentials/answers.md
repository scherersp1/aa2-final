# Unit 6: Logarithms & Exponentials — Full Worked Answers

---

## Topic Group A: Rational Exponents and Exponential Expressions

---

**1.** Simplify $27^{2/3}$.

$$27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$$

Take the root first: $\sqrt[3]{27} = 3$ because $3^3 = 27$. Then square: $3^2 = 9$.

**Key move:** Always take the root before raising to the power — it keeps the numbers small.

---

**2.** Simplify $\left(\dfrac{4}{9}\right)^{-3/2}$.

A negative exponent means take the reciprocal:

$$\left(\frac{4}{9}\right)^{-3/2} = \left(\frac{9}{4}\right)^{3/2}$$

Now apply the rational exponent:

$$= \left(\sqrt{\frac{9}{4}}\right)^3 = \left(\frac{3}{2}\right)^3 = \frac{27}{8}$$

**Key move:** Negative exponent → flip the fraction first, then apply $m/n$.

---

**3.** Simplify $16^{-3/4}$.

$$16^{-3/4} = \frac{1}{16^{3/4}} = \frac{1}{\left(\sqrt[4]{16}\right)^3} = \frac{1}{2^3} = \frac{1}{8}$$

Since $\sqrt[4]{16} = 2$ (because $2^4 = 16$), then $2^3 = 8$.

**Key move:** Negative exponent = reciprocal; then take the 4th root first.

---

**4.** Simplify $(8a^{-6})^{-2/3}$.

Apply the exponent to each factor:

$$= 8^{-2/3} \cdot \left(a^{-6}\right)^{-2/3}$$

$$= \frac{1}{8^{2/3}} \cdot a^{(-6)\cdot(-2/3)}$$

$$= \frac{1}{\left(\sqrt[3]{8}\right)^2} \cdot a^{4}$$

$$= \frac{1}{(2)^2} \cdot a^{4} = \frac{a^4}{4}$$

**Key move:** Distribute the outer exponent to both base and variable; multiply the exponents on the variable.

---

**5.** Simplify $\dfrac{x^{1/2} - 2x^{-1/2}}{x^{-1/2}}$.

Divide each term in the numerator by $x^{-1/2}$ (equivalently, multiply each term by $x^{1/2}$):

$$= \frac{x^{1/2}}{x^{-1/2}} - \frac{2x^{-1/2}}{x^{-1/2}}$$

$$= x^{1/2 - (-1/2)} - 2 \cdot x^{-1/2 - (-1/2)}$$

$$= x^{1} - 2x^{0} = x - 2$$

**Key move:** Split the fraction term by term; use quotient rule $x^m / x^n = x^{m-n}$.

---

**6.** Solve $8^x = 2^7 \cdot 4^9$.

Rewrite everything as powers of 2:

$$\left(2^3\right)^x = 2^7 \cdot \left(2^2\right)^9$$

$$2^{3x} = 2^7 \cdot 2^{18} = 2^{25}$$

Since bases are equal, set exponents equal:

$$3x = 25 \implies x = \frac{25}{3}$$

**Key move:** Express all bases as powers of the same prime before equating exponents.

---

**7.** Solve $\dfrac{5^{x^2}}{(5^x)^2} = 125$.

Simplify the left side:

$$\frac{5^{x^2}}{5^{2x}} = 5^{x^2 - 2x}$$

Right side: $125 = 5^3$.

$$5^{x^2 - 2x} = 5^3 \implies x^2 - 2x = 3$$

$$x^2 - 2x - 3 = 0 \implies (x-3)(x+1) = 0$$

$$x = 3 \quad \text{or} \quad x = -1$$

**Key move:** Simplify the left side using the quotient rule, then equate exponents.

---

**8.** Solve $\sqrt{\dfrac{9^{x+3}}{27^x}} = 81$.

Rewrite everything as powers of 3. Note $9 = 3^2$, $27 = 3^3$, $81 = 3^4$:

$$\sqrt{\frac{(3^2)^{x+3}}{(3^3)^x}} = 3^4$$

$$\left(\frac{3^{2x+6}}{3^{3x}}\right)^{1/2} = 3^4$$

$$\left(3^{2x+6-3x}\right)^{1/2} = 3^4$$

$$\left(3^{-x+6}\right)^{1/2} = 3^4$$

$$3^{(-x+6)/2} = 3^4$$

$$\frac{-x+6}{2} = 4 \implies -x + 6 = 8 \implies x = -2$$

**Key move:** Convert everything to powers of 3, simplify the fraction inside, apply the outer square root, then equate exponents.

---

**9.** Simplify $\dfrac{\left(\sqrt[3]{4a}\right)^2}{\sqrt[6]{4a}}$.

Write using fractional exponents:

$$= \frac{(4a)^{2/3}}{(4a)^{1/6}} = (4a)^{2/3 - 1/6} = (4a)^{4/6 - 1/6} = (4a)^{3/6} = (4a)^{1/2} = \sqrt{4a} = 2\sqrt{a}$$

**Key move:** Express both radicals with the same base expression $(4a)$, then subtract exponents.

---

## Topic Group B: Log Definition, Evaluation, and Basic Properties

---

**10.** Write in exponential form: $\log_3 81 = 4$.

$$3^4 = 81$$

**Key move:** $\log_b x = y \iff b^y = x$. The base stays the base, the log value becomes the exponent.

---

**11.** Write in logarithmic form: $5^{-2} = \dfrac{1}{25}$.

$$\log_5 \frac{1}{25} = -2$$

**Key move:** Reverse the definition: $b^y = x \iff \log_b x = y$.

---

**12.** Evaluate $\log_2 \sqrt{8}$.

$$\log_2 \sqrt{8} = \log_2 8^{1/2} = \log_2 (2^3)^{1/2} = \log_2 2^{3/2} = \frac{3}{2}$$

**Key move:** Express the argument as a power of the base, then use $\log_b b^x = x$.

---

**13.** Evaluate $\log_3 \dfrac{1}{81}$.

$$\log_3 \frac{1}{81} = \log_3 3^{-4} = -4$$

Since $81 = 3^4$, so $\dfrac{1}{81} = 3^{-4}$.

**Key move:** Rewrite the argument as a power of the base.

---

**14.** Evaluate $\log_{10} 100$.

$$\log_{10} 100 = \log_{10} 10^2 = 2$$

Or equivalently: $\log 100 = 2$ (common log).

**Key move:** $\log 100 = 2$ because $10^2 = 100$.

---

**15.** Evaluate $5^{\log_5 3}$.

By the inverse identity $b^{\log_b x} = x$:

$$5^{\log_5 3} = 3$$

**Key move:** The base and the base of the log match — they cancel, leaving the argument.

---

**16.** Evaluate $\log_2 16^7$.

**Method 1 (Power law):**
$$\log_2 16^7 = 7 \log_2 16 = 7 \cdot 4 = 28$$

**Method 2 (Rewrite base):**
$$\log_2 (2^4)^7 = \log_2 2^{28} = 28$$

Both give $28$.

**Key move:** Either use the power law and evaluate $\log_2 16 = 4$, or rewrite $16 = 2^4$ first.

---

**17.** Identify the error.

The student wrote $\log_2(8+8) = \log_2 8 + \log_2 8$. This is **wrong**.

The product law says $\log_b(M \cdot N) = \log_b M + \log_b N$ — it applies to a **product**, not a **sum**. There is no log law for $\log(M + N)$.

**Correct calculation:**
$$\log_2(8 + 8) = \log_2 16 = \log_2 2^4 = 4$$

**Watch out:** $\log(M+N) \neq \log M + \log N$. This is the most common error in the entire unit.

---

**18.** Solve $\log_2 \sqrt[3]{\dfrac{1}{4}} = x$.

Convert to exponential form: $2^x = \sqrt[3]{\dfrac{1}{4}}$.

Simplify the right side:
$$\sqrt[3]{\frac{1}{4}} = \left(\frac{1}{4}\right)^{1/3} = \left(\frac{1}{2^2}\right)^{1/3} = 2^{-2/3}$$

Therefore:
$$2^x = 2^{-2/3} \implies x = -\frac{2}{3}$$

**Key move:** Convert the radical to a fractional exponent, rewrite as a power of 2, then match exponents.

---

**19.** Solve $\log_x 7 = -\dfrac{1}{2}$.

Convert to exponential form:
$$x^{-1/2} = 7$$

$$\frac{1}{\sqrt{x}} = 7$$

Multiply both sides by $\sqrt{x}$:
$$1 = 7\sqrt{x} \implies \sqrt{x} = \frac{1}{7} \implies x = \frac{1}{49}$$

Check: $x = \dfrac{1}{49}$ must be a valid base: $x > 0$ ✓, $x \neq 1$ ✓.

**Key move:** Convert to exponential form, then treat as a rational exponent equation.

---

## Topic Group C: Laws of Logarithms — Expanding and Condensing

---

**20.** Expand $\log_3(9x^2)$.

$$\log_3(9x^2) = \log_3 9 + \log_3 x^2 = 2 + 2\log_3 x$$

Since $\log_3 9 = \log_3 3^2 = 2$.

**Key move:** Product law first, then power law.

---

**21.** Expand $\log_b \dfrac{x^2 \sqrt{y}}{z^3}$.

$$= \log_b(x^2 \sqrt{y}) - \log_b z^3 \quad \text{(quotient law)}$$
$$= \log_b x^2 + \log_b y^{1/2} - \log_b z^3 \quad \text{(product law)}$$
$$= 2\log_b x + \frac{1}{2}\log_b y - 3\log_b z \quad \text{(power law)}$$

**Key move:** Quotient law → product law → power law, in that order.

---

**22.** Condense $3\log x - \dfrac{1}{2}\log y + 2\log z$.

Power law (reverse) brings coefficients back up as exponents:
$$= \log x^3 - \log y^{1/2} + \log z^2$$

Product and quotient laws combine into one log:
$$= \log\!\left(\frac{x^3 \cdot z^2}{\sqrt{y}}\right)$$

**Key move:** Coefficients become exponents first; then addition → multiplication, subtraction → division.

---

**23.** Condense $\log_5 2 + \dfrac{1}{2}\log_5 x + \dfrac{1}{2}\log_5 y$.

$$= \log_5 2 + \log_5 x^{1/2} + \log_5 y^{1/2} \quad \text{(power law)}$$
$$= \log_5\!\left(2 \cdot x^{1/2} \cdot y^{1/2}\right) \quad \text{(product law)}$$
$$= \log_5\!\left(2\sqrt{xy}\right)$$

**Key move:** Get all coefficients as exponents, then combine products.

---

**24.** Find $\log 18$ given $\log 2 = 0.301$ and $\log 3 = 0.477$.

$$\log 18 = \log(9 \cdot 2) = \log(3^2 \cdot 2) = \log 3^2 + \log 2 = 2\log 3 + \log 2$$
$$= 2(0.477) + 0.301 = 0.954 + 0.301 = 1.255$$

**Key move:** Factor 18 into powers of 2 and 3 whose logs you know.

---

**25.** Express $\log_4 \dfrac{36}{5}$ given $\log_4 5 = x$ and $\log_4 3 = y$.

$$\log_4 \frac{36}{5} = \log_4 36 - \log_4 5 = \log_4(4 \cdot 9) - x$$
$$= \log_4 4 + \log_4 9 - x = 1 + \log_4 3^2 - x = 1 + 2y - x$$

**Key move:** Factor 36 into components ($4 \cdot 9 = 4 \cdot 3^2$) to use the given values.

---

## Topic Group D: Change of Base

---

**26.** $\log_3 20$ using change of base.

$$\log_3 20 = \frac{\log 20}{\log 3}$$

(or equivalently $\dfrac{\ln 20}{\ln 3}$)

**Key move:** $\log_b n = \dfrac{\log n}{\log b}$ — numerator is what you want, denominator is the original base.

---

**27.** Evaluate $\log_3 \sqrt{3}$ and $\log_{\sqrt{3}} 3$.

$$\log_3 \sqrt{3} = \log_3 3^{1/2} = \frac{1}{2}$$

$$\log_{\sqrt{3}} 3 = \frac{\log 3}{\log \sqrt{3}} = \frac{\log 3}{\frac{1}{2}\log 3} = 2$$

These are reciprocals: $\dfrac{1}{2}$ and $2$.

**Observation:** $\log_b n$ and $\log_n b$ are always reciprocals — they multiply to 1. This is the identity $\log_b n = \dfrac{1}{\log_n b}$.

---

**28.** Simplify $\dfrac{1}{\log_2 6} + \dfrac{1}{\log_5 6}$.

Use $\dfrac{1}{\log_b n} = \log_n b$:

$$= \log_6 2 + \log_6 5$$

Product law:
$$= \log_6(2 \cdot 5) = \log_6 10$$

**Key move:** Flip each fraction using the reciprocal identity, then the two logs share the same base and can be combined.

---

**29.** Simplify $\dfrac{1}{\log_2 6} + \dfrac{1}{\log_3 6} + \dfrac{1}{\log_5 6}$.

$$= \log_6 2 + \log_6 3 + \log_6 5 = \log_6(2 \cdot 3 \cdot 5) = \log_6 30$$

**Key move:** Same strategy as #28. Flip all three using the reciprocal identity, combine with the product law.

---

## Topic Group E: Solving Logarithmic Equations

---

**30.** Solve $\log_3 x = 4$.

Convert to exponential form: $x = 3^4 = 81$.

Check: $\log_3 81 = \log_3 3^4 = 4$ ✓

$$\boxed{x = 81}$$

**Key move:** $\log_b x = y \iff x = b^y$. Simple one-step conversion.

---

**31.** Solve $\log_4(x-6) + \log_4 x = 2$.

**Step 1 — Product law:**
$$\log_4[x(x-6)] = 2$$

**Step 2 — Convert to exponential:**
$$x(x-6) = 4^2 = 16$$

**Step 3 — Expand and solve:**
$$x^2 - 6x - 16 = 0 \implies (x-8)(x+2) = 0$$
$$x = 8 \quad \text{or} \quad x = -2$$

**Step 4 — Check domain:**

$x = 8$: arguments are $8 - 6 = 2 > 0$ ✓ and $8 > 0$ ✓ → Keep.

$x = -2$: argument $-2 - 6 = -8 < 0$ → Reject.

$$\boxed{x = 8}$$

**Watch out:** Always check — the algebra produced $x = -2$ but the domain rejects it.

---

**32.** Solve $\log_{49} 7 - \log_8 64 = x$.

Evaluate each term separately.

$$\log_{49} 7 = \log_{7^2} 7 = \frac{1}{2} \quad \text{(since } 49^{1/2} = 7\text{)}$$

$$\log_8 64 = \log_{2^3} 2^6 = \frac{6}{3} = 2 \quad \text{(since } 8^2 = 64\text{)}$$

$$x = \frac{1}{2} - 2 = -\frac{3}{2}$$

**Key move:** Evaluate each log separately by converting to exponential form or rewriting in terms of the same base.

---

**33.** Solve $\log_4\!\left(\log_2\!\left(\log_2 16\right)\right) = x$.

Work from the inside out.

**Innermost:** $\log_2 16 = \log_2 2^4 = 4$

**Middle:** $\log_2 4 = \log_2 2^2 = 2$

**Outer:** $\log_4 2 = \log_{2^2} 2 = \dfrac{1}{2}$

$$x = \frac{1}{2}$$

**Key move:** Evaluate from innermost outward, one layer at a time.

---

**34.** Solve $\log_5(\log_3 x) = 0$.

**Step 1:** Convert outer log: $5^0 = \log_3 x \implies 1 = \log_3 x$

**Step 2:** Convert inner log: $3^1 = x \implies x = 3$

Check: $\log_3 3 = 1$, and $\log_5(1) = 0$ ✓

$$\boxed{x = 3}$$

**Key move:** Outer log becomes exponential, creating a simpler log equation; repeat the process.

---

**35.** Solve $\log_2(x^2 - 4) - \log_2(x+2) = 3$.

**Step 1 — Quotient law:**
$$\log_2\!\left(\frac{x^2 - 4}{x+2}\right) = 3$$

**Step 2 — Factor the numerator:** $x^2 - 4 = (x+2)(x-2)$

$$\log_2\!\left(\frac{(x+2)(x-2)}{x+2}\right) = 3 \implies \log_2(x-2) = 3$$

(Valid as long as $x \neq -2$.)

**Step 3 — Convert:**
$$x - 2 = 2^3 = 8 \implies x = 10$$

**Step 4 — Check domain:** $x^2 - 4 = 96 > 0$ ✓, $x + 2 = 12 > 0$ ✓, $x - 2 = 8 > 0$ ✓

$$\boxed{x = 10}$$

**Key move:** Factor before simplifying; cancellation reduces the equation to a basic log.

---

## Topic Group F: Solving Exponential Equations

---

**36.** Solve $3^x = 81$.

$$3^x = 3^4 \implies x = 4$$

**Key move:** Rewrite 81 as a power of 3, then equate exponents.

---

**37.** Solve $4(x-2)^{-2} = 16$.

$$\frac{4}{(x-2)^2} = 16 \implies \frac{1}{(x-2)^2} = 4 \implies (x-2)^2 = \frac{1}{4}$$

$$x - 2 = \pm \frac{1}{2}$$

$$x = 2 + \frac{1}{2} = \frac{5}{2} \quad \text{or} \quad x = 2 - \frac{1}{2} = \frac{3}{2}$$

**Key move:** Treat $(x-2)$ as the variable; solve for it, then for $x$.

---

**38.** Solve $3^x + 1 = 2 \cdot 3^{-x}$.

**Step 1 — Multiply both sides by $3^x$:**
$$3^{2x} + 3^x = 2$$

**Step 2 — Let $u = 3^x$:**
$$u^2 + u - 2 = 0 \implies (u+2)(u-1) = 0$$
$$u = -2 \quad \text{or} \quad u = 1$$

**Step 3 — Back-substitute:**

$u = 3^x = -2$: impossible (exponential always positive) → Reject.

$u = 3^x = 1 = 3^0 \implies x = 0$ ✓

$$\boxed{x = 0}$$

**Key move:** Multiply through to clear $3^{-x}$, substitute $u = 3^x$, solve the quadratic, reject impossible values.

---

**39.** Solve $2^{2x} - 5 \cdot 2^x + 4 = 0$.

Note $2^{2x} = (2^x)^2$. Let $u = 2^x$:

$$u^2 - 5u + 4 = 0 \implies (u-4)(u-1) = 0$$
$$u = 4 \quad \text{or} \quad u = 1$$

Back-substitute:
- $2^x = 4 = 2^2 \implies x = 2$
- $2^x = 1 = 2^0 \implies x = 0$

$$\boxed{x = 2 \text{ or } x = 0}$$

**Key move:** Recognize $(2^x)^2$ and substitute $u = 2^x$ to get a quadratic. Both solutions are valid here since exponentials can equal positive values.

---

**40.** Solve $\log_{49} 7 - \log_8 64 = x$.

$$\log_{49} 7 = \log_{7^2} 7 = \frac{1}{2}$$
$$\log_8 64 = \log_{2^3} 2^6 = \frac{6}{3} = 2$$
$$x = \frac{1}{2} - 2 = -\frac{3}{2}$$

**Key move:** Convert each log by rewriting base and argument as powers of the same number.

---

## Topic Group G: Applications

---

**41.** $A = P(1+r)^t$ with $P = 1000$, $r = 0.06$, $t = 10$:

$$A = 1000(1.06)^{10} \approx 1000(1.7908) \approx \$1790.85$$

**Key move:** Substitute directly and evaluate. The exponent is the number of periods.

---

**42.** Half-life of 5 years: when $t = 5$, $A = \dfrac{P}{2}$.

$$\frac{P}{2} = Pe^{5r} \implies \frac{1}{2} = e^{5r} \implies \ln\!\left(\frac{1}{2}\right) = 5r \implies r = \frac{\ln(1/2)}{5} = \frac{-\ln 2}{5}$$

The equation for this substance is:
$$A = 80 e^{-(\ln 2 / 5)t}$$

(or equivalently $A = 80 \cdot 2^{-t/5}$, which is the same thing).

**Key move:** Set $A = P/2$ and solve for $r$ using natural log.

---

**43.** Population triples in 8 years under continuous growth:

$$3P = Pe^{8r} \implies 3 = e^{8r} \implies r = \frac{\ln 3}{8}$$

To grow to 10 times the original:
$$10P = Pe^{rt} \implies 10 = e^{(\ln 3 / 8)t} \implies \ln 10 = \frac{\ln 3}{8} \cdot t$$

$$t = \frac{8\ln 10}{\ln 3} \approx \frac{8(2.3026)}{1.0986} \approx 16.77 \text{ years}$$

**Key move:** Find $r$ first from the tripling condition, then plug $r$ into the second equation to solve for $t$.

---

**44.** True. If $\log_b M = \log_b N$, then $M = N$.

**Justification:** The log function $y = \log_b x$ is one-to-one (its inverse $y = b^x$ is a function), so it can take each value at most once. If $\log_b M = \log_b N$, then $b^{\log_b M} = b^{\log_b N}$, so $M = N$.

**Key move:** One-to-one functions preserve equality in both directions.

---

**45.** pH 3 means $[\text{H}^+] = 10^{-3}$. pH 5 means $[\text{H}^+] = 10^{-5}$.

Ratio:
$$\frac{10^{-3}}{10^{-5}} = 10^{-3-(-5)} = 10^2 = 100$$

The pH 3 solution is **100 times** more acidic.

**Key move:** Convert pH back to $[\text{H}^+]$ using $[\text{H}^+] = 10^{-\text{pH}}$, then divide. Each unit of pH represents a factor of 10.
