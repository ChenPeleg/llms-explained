The same building blocks form three families of models. Later work kept the overall plan and replaced many of its parts.

## Three families

| Family | Sees | Good at | Examples |
|---|---|---|---|
| Encoder only | The whole text | Classification, search, tagging | BERT, RoBERTa, DeBERTa |
| Decoder only | Only what came before | Writing, chat, code, general tasks | GPT, Llama, Mistral |
| Encoder–decoder | Input fully, output causally | Turning one text into another | T5, BART, the 2017 original |

:::tip A quick way to choose
Do you need a *label or a vector*? Consider an encoder. Do you need *new text*? Use a decoder. Do you have a clear input and output, such as translation, and a dedicated model to train? An encoder–decoder is a solid option.
:::

## 2017 against today

The block of a modern open model such as Llama 3 is easy to recognise, yet nearly every component has changed:

| Component | Original Transformer | Llama 3 |
|---|---|---|
| Normalisation | LayerNorm, after | RMSNorm, before |
| Activation | ReLU | SwiGLU |
| Positions | Added sine waves | RoPE, a rotation inside attention |
| Attention | Every head has its own K and V | Grouped-query attention |
| Bias terms | Yes | No |

None of these is revolutionary alone. Each made training a bit more stable, inference a bit cheaper or quality a bit better, and together they matter.

## Mixture of experts

One change is more substantial. In a **mixture-of-experts** (MoE) model, the feed-forward network is replaced by several, called *experts*, and a small *router* chooses a few of them for each token. Mixtral 8x7B has 8 experts per layer and uses 2 for each token.

The model can hold far more parameters without doing proportionally more work per token. It still needs memory for all of them.

## Beyond the Transformer

Attention's $n^2$ cost keeps people looking for alternatives. State-space models such as Mamba process a sequence with a cost that grows linearly with length. Some recent models are hybrids that mix such layers with attention. So far, the Transformer remains the reference that others are compared with.

:::quiz
You need to assign one of 20 categories to millions of short support messages, cheaply. What is a sensible first choice?
- [x] A small fine-tuned encoder
- [ ] The largest available decoder
- [ ] An encoder–decoder trained for translation
> The output is a label, not text. An encoder reads the whole message at once and is cheap to run.
:::

## Read the originals

- Raffel and colleagues (2019), [T5](https://arxiv.org/abs/1910.10683)
- Llama Team (2024), [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- Jiang and colleagues (2024), [Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- Gu & Dao (2023), [Mamba](https://arxiv.org/abs/2312.00752)
