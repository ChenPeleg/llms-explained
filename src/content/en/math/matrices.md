A **matrix** is a table of numbers. But the more useful picture is a machine: a vector goes in, and another vector comes out.

## The recipe

Each row of the matrix forms a [dot product](/math/dot-product) with the vector. Every row yields one number of the result:

$$
\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix} \begin{pmatrix} 4 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \cdot 4 + 0 \cdot 1 \\ 1 \cdot 4 + 3 \cdot 1 \end{pmatrix} = \begin{pmatrix} 8 \\ 7 \end{pmatrix}
$$

So a matrix asks several questions of the vector at once, one per row.

## What a matrix does to space

Apply the matrix not to one arrow but to *all* points. It can stretch, rotate, shear or mirror the plane. Grid lines always remain straight and evenly spaced.

:::widget MatrixTransform

The columns of the matrix tell you where the two basic arrows (1, 0) and (0, 1) end up. Everything else follows.

## Shapes must fit

A matrix with $m$ rows and $n$ columns takes vectors with $n$ numbers and returns vectors with $m$ numbers. It can therefore change the *dimension* as well.

$$
(m \times n) \cdot (n \times k) = (m \times k)
$$

When two matrices are multiplied, the inner numbers must be equal, and the outer ones remain. Most error messages when programming models concern exactly this rule.

## One after the other

Multiplying two matrices means running the machines one after the other: $AB$ does first $B$, then $A$. The order matters. Turning and then stretching is not the same as stretching and then turning.

:::key Why everything consists of matrices
The parameters of a language model are almost all numbers in matrices. Multiplying matrices consists of countless independent small calculations, and graphics processors can perform thousands of them simultaneously.
:::

:::quiz
A matrix has 3 rows and 5 columns. What goes in, and what comes out?
- [ ] 3 numbers in, 5 out
- [x] 5 numbers in, 3 out
- [ ] 15 numbers in, 1 out
> Each row has 5 numbers, so it needs a vector with 5. There are 3 rows, so there are 3 results.
:::
