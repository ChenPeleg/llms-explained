"An owl reading a newspaper, watercolour." A few seconds later, the picture is there. It did not come from a database, and it was not painted from left to right. It emerged out of pure noise.

## Forwards it is easy

Take a photo and add a little noise. And again, and again. After many steps, only flickering remains. Destroying is easy, and that is precisely what makes good training material: for every noisy picture, we know what the *less* noisy one looked like.

:::widget NoiseSteps

## Backwards it is learned

The model gets a noisy picture and predicts the **noise** in it:

$$
x_t = \sqrt{\bar\alpha_t}\; x_0 + \sqrt{1 - \bar\alpha_t}\; \epsilon \qquad\qquad \mathcal{L} = \lVert \epsilon - \epsilon_\theta(x_t, t) \rVert^2
$$

- $x_0$ is the original picture and $\epsilon$ the noise,
- $\bar\alpha_t$ falls from 1 to 0 and says how much of the picture is still left.

To *generate*, one starts with pure noise, has it predicted, subtracts a little of it, and repeats this 20 to 50 times. Rough shapes appear first, and details last.

## How does the text come in?

The description is turned into vectors by a text encoder. In every step, the picture looks at them through [cross-attention](/attention/cross-attention): the place where the owl is to appear attends to the word "owl".

A slider in many programs is called **guidance**. The model predicts once with and once without the text, and the difference is amplified. A high value follows the text more strictly, but pictures become more uniform and garish.

## Calculating in a small space

A picture of 1024 × 1024 pixels has over three million numbers. **Latent diffusion**, the basis of *Stable Diffusion*, first compresses the picture into a much smaller representation, does all the steps there, and unpacks it at the end. Only this made image generation possible on a home computer.

:::note The other way
Some newer models generate pictures like text: token by token, with the same Transformer that also writes the answers. Mixtures of both methods are common. Conversely, [diffusion](/architectures/diffusion) is also being tried for text.
:::

:::quiz
What does the network learn in the training of a diffusion model?
- [ ] To memorise pictures
- [x] To recognise the noise in a noisy picture
- [ ] To add noise as evenly as possible
> Adding noise is done by a fixed formula. Recognising it, so that it can be removed, is the learned part.
:::

## Read the originals

- Ho, Jain & Abbeel (2020), [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239)
- Rombach and colleagues (2021), [High-Resolution Image Synthesis with Latent Diffusion Models](https://arxiv.org/abs/2112.10752)
- Ho & Salimans (2022), [Classifier-Free Diffusion Guidance](https://arxiv.org/abs/2207.12598)
