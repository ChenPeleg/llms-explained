You do not need a data centre. Models with open weights can be downloaded and run on an ordinary computer, without the internet and without your texts leaving the house.

## Does it fit?

The first question is always memory: weights + KV-cache + some room for everything else.

:::widget WillItRun

A rule of thumb: with 4 bits, a model needs a little more than *half a gigabyte per billion parameters*.

## Which hardware?

| Device | Strength | Weakness |
|---|---|---|
| Graphics card | Very fast memory | Little of it, often 8 to 24 GB |
| Computer with shared memory | Much memory for the GPU | Slower than a good graphics card |
| Ordinary processor | Works everywhere | Slow, only for small models |
| Phone | Always with you | Very little memory, gets hot |

If a model does not fit on the graphics card, part of it can stay in the main memory. That works, but each token then has to wait for the slow part.

## The software

- **llama.cpp** runs on almost anything, from a phone to a server. Its file format *GGUF* contains quantized weights and the tokenizer in a single file.
- **Ollama** and **LM Studio** make downloading and chatting as easy as installing an app.
- **vLLM** is intended for servers with many users.

In the file names you will find abbreviations such as `Q4_K_M`: 4 bits, in groups with their own step sizes, medium size. It is a good first choice.

## A few honest words

:::note Local or in the cloud?
Local models protect your privacy, cost nothing per question and work on the train. But models that fit on a laptop are clearly weaker than the largest ones, especially in difficult reasoning and rarer languages. For summarising, rephrasing and simple questions, they are often enough.
:::

Also pay attention to the **licence**. "Open weights" does not automatically mean that everything is permitted, and the training data are usually not published.

:::quiz
You have 16 GB of memory, of which 12 GB are free. Which model fits comfortably?
- [ ] 70 billion parameters with 4 bits
- [x] 8 billion parameters with 4 bits
- [ ] 8 billion parameters with 16 bits
> 8 billion with 4 bits are about 4 to 5 GB. With 16 bits it would be 16 GB, and the 70-billion model needs at least 35 GB.
:::

## Read on

- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [vLLM](https://docs.vllm.ai/)
