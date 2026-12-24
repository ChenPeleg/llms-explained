You are standing on a hillside in thick fog. You see nothing, but you can feel with your feet which way the ground slopes. That is enough to walk down. Models learn in the same way, and the feeling in the feet is the **derivative**.

## Slope at a point

The derivative of a function $f$ at a point says: if I change $x$ a tiny bit, how much does $f(x)$ change?

$$
f'(x) \approx \frac{f(x + h) - f(x)}{h} \qquad \text{for a tiny } h
$$

- Slope 3: a small step to the right raises the result three times as much.
- Slope 0: flat ground, perhaps a valley or a peak.
- Slope −2: going right leads downhill.

:::widget SlopeExplorer

Make $h$ smaller and watch the line through the two points turn into the tangent.

## Rules worth knowing

| Function | Slope |
|---|---|
| $c$ (constant) | $0$ |
| $a \cdot x$ | $a$ |
| $x^2$ | $2x$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $1/x$ |

## Several inputs: the gradient

A model's loss depends on billions of parameters. For each one, we can ask: if only *this* parameter moves, how does the loss change? The list of all these answers is the **gradient**. It points in the direction of steepest ascent. So walk the other way: that is [gradient descent](/training/gradient-descent).

## Chains

When functions are nested, slopes multiply. If $y$ grows 2 times as fast as $x$, and $z$ grows 3 times as fast as $y$, then $z$ grows 6 times as fast as $x$:

$$
\frac{dz}{dx} = \frac{dz}{dy} \cdot \frac{dy}{dx}
$$

This **chain rule** is the whole secret behind [backpropagation](/training/backpropagation).

:::quiz
What is the slope of $f(x) = x^2$ at the point $x = 3$?
- [ ] 9
- [x] 6
- [ ] 3
> The slope is $2x$, so $2 \cdot 3 = 6$. The number 9 is the value of the function, not its slope.
:::
