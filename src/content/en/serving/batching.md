A bus that waits until every passenger has reached the last stop before letting anyone on again would be absurd. The first language model servers worked exactly like that.

## Static batching: the slow bus

A group of requests starts together and ends together. If one user wants one word and another a whole essay, the first seat stays empty until the essay is finished. New requests wait outside.

## Continuous batching: change at every stop

Language models write in small steps, one token for everyone per step. So passengers can be exchanged after *every* step. If an answer is finished, the next request takes the free seat at once.

:::widget BatchingSimulator

This idea comes from the *Orca* system (2022). For a model the size of GPT-3, its authors reported up to 37 times the throughput of the comparison system at the same latency. Today it is standard in practically every server.

## A new arrival brakes everyone

One difficulty remains. A new request must first [read its prompt](/inference/latency), and a long prompt takes much longer than a normal step. During this time, the others get stuck in mid-sentence.

- **Chunked prefill:** cut the long prompt into pieces and mix one piece into each step.
- **Separate machines:** some GPUs only read prompts, others only write. The KV-cache is sent across.

:::tip Fairness is a decision
Should the short request jump the queue? Should paying customers go first? A server's *scheduler* answers these questions many times per second.
:::

:::quiz
Three answers of 2, 2 and 10 tokens run in a static batch. How many of the 30 seats (3 seats × 10 steps) are used?
- [x] 14
- [ ] 24
- [ ] 30
> Only $2 + 2 + 10 = 14$ tokens are written. More than half of the seats stay empty.
:::

## Read the originals

- Yu and colleagues (2022), [Orca: A Distributed Serving System for Transformer-Based Generative Models](https://www.usenix.org/conference/osdi22/presentation/yu)
- Agrawal and colleagues (2024), [Sarathi-Serve](https://arxiv.org/abs/2403.02310)
