# Unit 6: Logarithms & Exponentials

---

## Section 1: Rational Exponents

### The Big Idea

Exponents do not have to be whole numbers. A fraction as an exponent is just another way of writing a radical. Once you see the pattern, the "Exponent Bible" rules all still apply — you are just applying them to fractions.

### The Core Rules (from the Exponent Bible)

$$x^{1/n} = \sqrt[n]{x}$$

$$x^{m/n} = \left(\sqrt[n]{x}\right)^m = \sqrt[n]{x^m}$$

$$x^{-m} = \frac{1}{x^m}$$

You can always choose which form is easier: take the root first (usually smaller numbers), then raise to the power — or raise to the power first, then take the root. Taking the root first almost always gives cleaner arithmetic.

### Other Exponent Laws to Keep Handy

| Rule | Formula |
|------|---------|
| Product | $x^m \cdot x^n = x^{m+n}$ |
| Quotient | $\dfrac{x^m}{x^n} = x^{m-n}$ |
| Power of a power | $(x^m)^n = x^{mn}$ |
| Power of a product | $(xy)^n = x^n y^n$ |
| Zero exponent | $x^0 = 1$ |

**Common mistake flagged:** $(x+y)^n \neq x^n + y^n$ and $\sqrt{x+y} \neq \sqrt{x} + \sqrt{y}$. You cannot distribute an exponent over addition — only over multiplication.

### Worked Examples

**Example 1.** Simplify $27^{2/3}$.

$$27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$$

Take the cube root first: $\sqrt[3]{27} = 3$ (since $3^3 = 27$). Then square: $3^2 = 9$.

**Example 2.** Simplify $\left(\dfrac{4}{9}\right)^{-3/2}$.

Step 1 — flip the fraction (negative exponent):
$$\left(\frac{4}{9}\right)^{-3/2} = \left(\frac{9}{4}\right)^{3/2}$$

Step 2 — apply the rational exponent:
$$\left(\frac{9}{4}\right)^{3/2} = \left(\sqrt{\frac{9}{4}}\right)^3 = \left(\frac{3}{2}\right)^3 = \frac{27}{8}$$

**Example 3 (from final review).** Simplify $(8a^{-6})^{-2/3}$.

$$= 8^{-2/3} \cdot a^{(-6)(-2/3)} = \frac{1}{8^{2/3}} \cdot a^4 = \frac{1}{(\sqrt[3]{8})^2} \cdot a^4 = \frac{1}{4} \cdot a^4 = \frac{a^4}{4}$$

**Example 4 (from final review).** Solve $8^x = 2^7 \cdot 4^9$.

Rewrite everything as powers of 2:
$$2^{3x} = 2^7 \cdot 2^{18} = 2^{25}$$
$$3x = 25 \implies x = \frac{25}{3}$$

---

## Section 2: Exponential Functions

### The Big Idea

An exponential function has the variable in the exponent, not the base. The base $b$ must satisfy $b > 0$ and $b \neq 1$.

$$y = b^x, \quad b > 0,\ b \neq 1$$

The graph of $y = b^x$ always:
- Passes through $(0, 1)$ — because $b^0 = 1$ for any $b$
- Passes through $(1, b)$
- Has horizontal asymptote $y = 0$ (the $x$-axis)
- Has domain: all real numbers; range: $y > 0$

When $b > 1$: the function **grows** (increases left to right).
When $0 < b < 1$: the function **decays** (decreases left to right).

The number $e \approx 2.718$ is special — it appears naturally in continuous growth and decay. The function $y = e^x$ is its own derivative, which makes it fundamental in calculus.

### Key Points to Plot

For $y = 2^x$: the anchor points are $(-1, \tfrac{1}{2})$, $(0, 1)$, $(1, 2)$, $(2, 4)$, $(3, 8)$.

The graph rises steeply to the right, hugs the $x$-axis to the left, and never touches the $x$-axis.

---

## Section 3: Compositions of Functions

### The Big Idea

When you compose $f$ and $g$, you feed the output of one function into the input of the other. The notation $(f \circ g)(x)$ means: first apply $g$, then apply $f$ to that result.

$$(f \circ g)(x) = f(g(x))$$

Order matters: $(f \circ g)(x)$ is generally different from $(g \circ f)(x)$.

### Worked Example

Let $f(x) = x^2 + 1$ and $g(x) = 3x - 2$.

$(f \circ g)(x) = f(g(x)) = f(3x-2) = (3x-2)^2 + 1 = 9x^2 - 12x + 4 + 1 = 9x^2 - 12x + 5$

$(g \circ f)(x) = g(f(x)) = g(x^2+1) = 3(x^2+1) - 2 = 3x^2 + 1$

These are not the same. Always pay attention to which function is on the outside.

---

## Section 4: Inverse Functions

### The Big Idea

The inverse of a function $f$ "undoes" what $f$ does. If $f(a) = b$, then $f^{-1}(b) = a$. Graphically, $f^{-1}$ is the reflection of $f$ over the line $y = x$ — every $(x, y)$ point on $f$ becomes a $(y, x)$ point on $f^{-1}$.

### How to Find the Inverse

1. Replace $f(x)$ with $y$.
2. Swap $x$ and $y$.
3. Solve for $y$.
4. Write $f^{-1}(x) = \ldots$

### Verifying an Inverse

Two functions are inverses if and only if both compositions equal $x$:
$$(f \circ f^{-1})(x) = x \quad \text{and} \quad (f^{-1} \circ f)(x) = x$$

### Worked Example

From the April 16 notes: let $g(x) = \log_4 x$.

**Step 1:** Write $y = \log_4 x$.
**Step 2:** Swap: $x = \log_4 y$.
**Step 3:** Rewrite as exponential: $4^x = y$.
**Step 4:** So $g^{-1}(x) = 4^x$.

The graph of $g(x) = \log_4 x$ passes through $(1, 0)$, $(4, 1)$, $(\tfrac{1}{4}, -1)$. Domain: $x > 0$, Range: all reals.
Its inverse $g^{-1}(x) = 4^x$ passes through $(0, 1)$, $(1, 4)$, $(-1, \tfrac{1}{4})$.

They are mirror images over $y = x$.

---

## Section 5: The Logarithm — Definition and Basic Properties

### The Big Idea

A logarithm answers the question: "What exponent do I need on the base $b$ to get $x$?"

$$\log_b x = y \iff b^y = x$$

This bidirectional definition is the single most important thing in this unit. Every log problem ultimately converts to exponential form (or vice versa). Memorize the arrow: **log form $\leftrightarrow$ exponential form**.

### Domain

The input to a logarithm must be **strictly positive**: $\log_b x$ is only defined for $x > 0$. The base must satisfy $b > 0$ and $b \neq 1$.

### Special Logs

- **Common log:** $\log x = \log_{10} x$ (base 10 is implied when no base is written)
- **Natural log:** $\ln x = \log_e x$ (base $e \approx 2.718$)

### Four Key Identities

$$\log_b 1 = 0 \qquad \text{(because } b^0 = 1\text{)}$$
$$\log_b b = 1 \qquad \text{(because } b^1 = b\text{)}$$
$$b^{\log_b x} = x \qquad \text{(exponential undoes log)}$$
$$\log_b b^x = x \qquad \text{(log undoes exponential)}$$

The last two identities show that $y = \log_b x$ and $y = b^x$ are inverses of each other.

### Worked Examples

**Example 1.** Evaluate $\log_2 \sqrt{8}$.

$$\log_2 \sqrt{8} = \log_2 8^{1/2} = \log_2 (2^3)^{1/2} = \log_2 2^{3/2} = \frac{3}{2}$$

**Example 2.** Evaluate $\log_3 \dfrac{1}{81}$.

$$\log_3 \frac{1}{81} = \log_3 3^{-4} = -4$$

**Example 3 (from April 16 notes).** Solve $\log_2 \sqrt[3]{\tfrac{1}{4}} = x$.

$$2^x = \sqrt[3]{\frac{1}{4}} = \sqrt[3]{\frac{1}{2^2}} = \left(2^{-2}\right)^{1/3} = 2^{-2/3}$$
$$\therefore x = -\frac{2}{3}$$

**Example 4 (from April 16 notes).** Solve $\log_x 7 = -\tfrac{1}{2}$.

$$x^{-1/2} = 7 \implies \frac{1}{\sqrt{x}} = 7 \implies \sqrt{x} = \frac{1}{7} \implies x = \frac{1}{49}$$

**Example 5.** Evaluate $5^{\log_5 3}$.

By the identity $b^{\log_b x} = x$:
$$5^{\log_5 3} = 3$$

---

## Section 6: Laws of Logarithms

### The Three Laws

These come directly from the class notes (April 16). The laws of logarithms mirror the laws of exponents — they exist because logs *are* exponents.

$$\textbf{Product Law:} \quad \log_b(MN) = \log_b M + \log_b N$$

$$\textbf{Quotient Law:} \quad \log_b\!\left(\frac{M}{N}\right) = \log_b M - \log_b N$$

$$\textbf{Power Law:} \quad \log_b M^k = k \log_b M$$

**Why the power law works** (from the April 16 notes):
$$\log_3 x^3 = \log_3(x \cdot x \cdot x) = \log_3 x + \log_3 x + \log_3 x = 3\log_3 x$$

**Critical mistake to avoid:**
$$\log(M + N) \neq \log M + \log N$$
The product law applies to the log of a **product**, not to the sum of logs (backwards). Students confuse this constantly. There is no simplification for $\log(M+N)$.

**Another common mistake:** $\log_b M^k \neq (\log_b M)^k$.
The power $k$ moves to become a coefficient, not an exponent on the entire log expression.

### Worked Examples

**Example 1 (from final review).** Expand $\log_b \dfrac{x^2 \sqrt{y}}{z^3}$.

$$= \log_b(x^2 \sqrt{y}) - \log_b z^3 \quad \text{(quotient law)}$$
$$= \log_b x^2 + \log_b y^{1/2} - \log_b z^3 \quad \text{(product law)}$$
$$= 2\log_b x + \frac{1}{2}\log_b y - 3\log_b z \quad \text{(power law)}$$

**Example 2 (from final review).** Condense $3\log x - \dfrac{1}{2}\log y + 2\log z$.

Work backwards through the laws:

$$= \log x^3 - \log y^{1/2} + \log z^2 \quad \text{(power law)}$$
$$= \log\!\left(\frac{x^3 z^2}{\sqrt{y}}\right) \quad \text{(product and quotient laws)}$$

**Example 3 (from April 16 notes).** Condense $\log_5 2 + \tfrac{1}{2}\log_5 x + \tfrac{1}{2}\log_5 y$.

$$= \log_5 2 + \log_5 x^{1/2} + \log_5 y^{1/2} = \log_5\!\left(2\sqrt{xy}\right)$$

**Example 4 (from April 16 notes).** Compute $\log_2 16^7$.

Method 1 — Power law: $7 \log_2 16 = 7 \cdot 4 = 28$

Method 2 — Rewrite: $\log_2(2^4)^7 = \log_2 2^{28} = 28$

**Example 5 (from April 16 notes — given $\log 2 = 0.30$, $\log 3 = 0.48$).** Find $\log 18$.

$$\log 18 = \log(9 \cdot 2) = \log 3^2 + \log 2 = 2(0.48) + 0.30 = 0.96 + 0.30 = 1.26$$

**Domain warning on the power law:**

$$\log x^2 = 2\log|x|, \quad \text{not } 2\log x$$

When $x < 0$, $x^2 > 0$ so $\log x^2$ is defined, but $\log x$ is not. Writing $2\log x$ loses the domain. In class notation we write $2\log|x|$ to be precise. (On most Belmont Hill problems $x > 0$ is assumed, so this rarely matters — but know it.)

---

## Section 7: Change of Base

### Two Forms

When your calculator only has $\log$ (base 10) and $\ln$ (base $e$), you need to convert any other base:

$$\log_b n = \frac{\log n}{\log b} = \frac{\ln n}{\ln b}$$

There is a second form that is extremely useful for competition-style problems that appear on the final:

$$\log_b n = \frac{1}{\log_n b}$$

This says: $\log_b n$ and $\log_n b$ are reciprocals of each other.

### Worked Examples

**Example 1 (from April 16 notes — problem 32).** Evaluate $\log_2 8$ and $\log_8 2$.

$$\log_2 8 = 3 \quad \text{and} \quad \log_8 2 = \frac{1}{3}$$

These are reciprocals. $\log_2 8 \cdot \log_8 2 = 3 \cdot \tfrac{1}{3} = 1$ — always true for reciprocal bases.

**Example 2 (from April 16 notes — problem 32).** Evaluate $\log_3 \sqrt{3}$ and $\log_{\sqrt{3}} 3$.

$$\log_3 \sqrt{3} = \log_3 3^{1/2} = \frac{1}{2} \quad \text{and} \quad \log_{\sqrt{3}} 3 = 2$$

Again, reciprocals.

**Example 3 (from final review — problem 26).** Simplify $\dfrac{1}{\log_2 6} + \dfrac{1}{\log_5 6}$.

Using $\dfrac{1}{\log_b n} = \log_n b$:

$$\frac{1}{\log_2 6} + \frac{1}{\log_5 6} = \log_6 2 + \log_6 5$$

Now use the product law:
$$= \log_6(2 \cdot 5) = \log_6 10 = \frac{\log 10}{\log 6} = \frac{1}{\log 6}$$

Or, recognizing $\log_6 10 = \log_6(6 \cdot \tfrac{10}{6})$ is messier — just leave as $\log_6 10$, or note this equals $\dfrac{1}{\log 6}$.

---

## Section 8: Solving Logarithmic Equations

### The Strategy

1. **Isolate** the logarithm (or get all logs on one side, combined into one log using the laws).
2. **Convert** to exponential form: $\log_b x = y \implies b^y = x$.
3. **Solve** the resulting equation.
4. **Check domain:** Plug your answer back into the original equation and verify every argument of every log is positive. If not, reject that solution.

### Worked Example (from the final review — problem 24)

Solve $\log_4(x-6) + \log_4 x = 2$.

**Step 1 — Combine logs using the product law:**
$$\log_4\!\left[x(x-6)\right] = 2$$

**Step 2 — Convert to exponential form:**
$$x(x-6) = 4^2 = 16$$

**Step 3 — Expand and solve:**
$$x^2 - 6x = 16$$
$$x^2 - 6x - 16 = 0$$
$$(x-8)(x+2) = 0$$
$$x = 8 \quad \text{or} \quad x = -2$$

**Step 4 — Check domain:**
- For $x = 8$: $\log_4(8-6) = \log_4 2 > 0$ ✓ and $\log_4 8 > 0$ ✓ → **Keep.**
- For $x = -2$: $\log_4(-2-6) = \log_4(-8)$ — negative argument → **Reject.**

$$\boxed{x = 8}$$

**Watch out:** Always check for extraneous solutions in log equations. Algebra can create fake answers that violate the domain. This is a guaranteed point-loser on the final if skipped.

---

## Section 9: Solving Exponential Equations

### Strategy 1 — Common Base

If both sides can be written as powers of the same base, set the exponents equal.

**Example (from final review — 32a).** Solve $8^x = 2^7 \cdot 4^9$.

$$2^{3x} = 2^7 \cdot 2^{18} = 2^{25} \implies 3x = 25 \implies x = \frac{25}{3}$$

**Example (from final review — 32c).** Solve $\dfrac{5^{x^2}}{(5^x)^2} = 125$.

$$5^{x^2 - 2x} = 5^3 \implies x^2 - 2x = 3 \implies x^2 - 2x - 3 = 0 \implies (x-3)(x+1) = 0$$
$$x = 3 \quad \text{or} \quad x = -1$$

### Strategy 2 — Take Log of Both Sides

When the bases cannot be matched, apply $\log$ to both sides and use the power law.

**Example.** Solve $3^x = 20$.
$$\log 3^x = \log 20 \implies x \log 3 = \log 20 \implies x = \frac{\log 20}{\log 3}$$

### Strategy 3 — Substitution for Quadratic-Type Equations

**Example (from the final review — problem 25, and from class):** Solve $3^x + 1 = 2 \cdot 3^{-x}$.

**Step 1 — Multiply both sides by $3^x$** to clear the negative exponent:
$$3^x \cdot 3^x + 1 \cdot 3^x = 2 \cdot 3^{-x} \cdot 3^x$$
$$(3^x)^2 + 3^x = 2$$

**Step 2 — Let $u = 3^x$:**
$$u^2 + u = 2$$
$$u^2 + u - 2 = 0$$
$$(u+2)(u-1) = 0$$
$$u = -2 \quad \text{or} \quad u = 1$$

**Step 3 — Back-substitute $u = 3^x$:**
- $3^x = -2$: impossible (exponential is always positive) → Reject.
- $3^x = 1 = 3^0 \implies x = 0$ ✓

$$\boxed{x = 0}$$

The key move: multiply by $3^x$ to turn $3^{-x}$ into a constant, creating a polynomial in $u = 3^x$.

---

## Section 10: Nested Logarithms

### The Strategy

Work from the outside in — but solve from the inside out. Convert the outermost log to exponential form, solve for the inner log, then repeat.

**Example (from April 16 notes — problem 39).** Solve $\log_5(\log_3 x) = 0$.

**Step 1:** $5^0 = \log_3 x \implies 1 = \log_3 x$

**Step 2:** $3^1 = x \implies \boxed{x = 3}$

**Example (from April 16 notes — problem 40).** Solve $\log_4(\log_3(\log_2 x)) = 0$.

**Step 1:** $4^0 = \log_3(\log_2 x) \implies 1 = \log_3(\log_2 x)$

**Step 2:** $3^1 = \log_2 x \implies 3 = \log_2 x$

**Step 3:** $2^3 = x \implies \boxed{x = 8}$

The pattern: each $= 0$ statement peels off one layer. Every time $\log_b(\cdot) = 0$ you replace it with $b^0 = 1 = $ (inner expression), then solve the inner equation.

---

## Section 11: Applications — Growth and Decay

### Two Formulas

**Compound interest / discrete growth:**
$$A = P(1 + r)^t$$
- $A$ = final amount
- $P$ = initial amount (principal)
- $r$ = rate per period (as a decimal)
- $t$ = number of periods

**Continuous growth/decay:**
$$A = Pe^{rt}$$
- Same variables, but growth is happening every instant
- When $r > 0$: growth; when $r < 0$: decay

### Worked Example

A colony of bacteria starts at 500 and doubles every 3 hours. How many bacteria after 12 hours?

This is discrete doubling: each period is 3 hours, $r = 1$ (doubles means $1 + r = 2$), so:
$$A = 500 \cdot 2^{12/3} = 500 \cdot 2^4 = 500 \cdot 16 = 8000$$

**Example using continuous decay.** A substance decays continuously at $r = -0.05$ per year. Starting from 200 grams, how much remains after 10 years?
$$A = 200 e^{(-0.05)(10)} = 200 e^{-0.5} \approx 200(0.6065) \approx 121.3 \text{ g}$$

To find the **half-life** (when does $A = P/2$?):
$$\frac{P}{2} = Pe^{rt} \implies \frac{1}{2} = e^{rt} \implies \ln\!\left(\frac{1}{2}\right) = rt \implies t = \frac{-\ln 2}{r}$$

---

## Quick Reference: Most-Tested Facts

| Fact | Statement |
|------|-----------|
| Log definition | $\log_b x = y \iff b^y = x$ |
| Log of 1 | $\log_b 1 = 0$ |
| Log of base | $\log_b b = 1$ |
| Inverse identity | $b^{\log_b x} = x$ and $\log_b b^x = x$ |
| Product law | $\log_b(MN) = \log_b M + \log_b N$ |
| Quotient law | $\log_b(M/N) = \log_b M - \log_b N$ |
| Power law | $\log_b M^k = k\log_b M$ |
| Change of base | $\log_b n = \dfrac{\log n}{\log b}$ |
| Reciprocal bases | $\log_b n = \dfrac{1}{\log_n b}$ |
| Domain of log | $x > 0$ only |
| $\log(M+N)$ | **Cannot be simplified** — biggest trap on the test |
