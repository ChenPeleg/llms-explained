import torch
import torch.nn as nn
from torch.nn import functional as F

torch.manual_seed(1337)

batch_size = 32      # texts per step
block_size = 64      # context: characters the model can see
n_embd = 128         # numbers per token
n_head = 4
n_layer = 4
steps = 3000
learning_rate = 1e-3

# ---- data
text = open("input.txt", encoding="utf-8").read()
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
itos = {i: c for c, i in stoi.items()}
encode = lambda s: [stoi[c] for c in s]
decode = lambda ids: "".join(itos[i] for i in ids)

data = torch.tensor(encode(text))
n = int(0.9 * len(data))
train_data, val_data = data[:n], data[n:]

def get_batch(split):
    source = train_data if split == "train" else val_data
    starts = torch.randint(len(source) - block_size, (batch_size,))
    x = torch.stack([source[i : i + block_size] for i in starts])
    y = torch.stack([source[i + 1 : i + block_size + 1] for i in starts])
    return x, y

# ---- model
class SelfAttention(nn.Module):
    def __init__(self):
        super().__init__()
        self.qkv = nn.Linear(n_embd, 3 * n_embd, bias=False)
        self.out = nn.Linear(n_embd, n_embd)
        mask = torch.tril(torch.ones(block_size, block_size)).bool()
        self.register_buffer("mask", mask)

    def forward(self, x):
        B, T, C = x.shape
        q, k, v = self.qkv(x).chunk(3, dim=-1)
        # one row per head: (B, heads, T, C / heads)
        q, k, v = [
            t.view(B, T, n_head, C // n_head).transpose(1, 2) for t in (q, k, v)
        ]
        scores = q @ k.transpose(-2, -1) / (C // n_head) ** 0.5
        scores = scores.masked_fill(~self.mask[:T, :T], float("-inf"))
        x = F.softmax(scores, dim=-1) @ v
        return self.out(x.transpose(1, 2).reshape(B, T, C))

class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.norm1 = nn.LayerNorm(n_embd)
        self.attention = SelfAttention()
        self.norm2 = nn.LayerNorm(n_embd)
        self.feed_forward = nn.Sequential(
            nn.Linear(n_embd, 4 * n_embd),
            nn.GELU(),
            nn.Linear(4 * n_embd, n_embd),
        )

    def forward(self, x):
        x = x + self.attention(self.norm1(x))
        x = x + self.feed_forward(self.norm2(x))
        return x

class GPT(nn.Module):
    def __init__(self):
        super().__init__()
        self.tokens = nn.Embedding(len(chars), n_embd)
        self.positions = nn.Embedding(block_size, n_embd)
        self.blocks = nn.Sequential(*[Block() for _ in range(n_layer)])
        self.norm = nn.LayerNorm(n_embd)
        self.head = nn.Linear(n_embd, len(chars))

    def forward(self, ids, targets=None):
        B, T = ids.shape
        x = self.tokens(ids) + self.positions(torch.arange(T))
        logits = self.head(self.norm(self.blocks(x)))
        if targets is None:
            return logits, None
        loss = F.cross_entropy(logits.view(B * T, -1), targets.view(B * T))
        return logits, loss

model = GPT()
print(sum(p.numel() for p in model.parameters()), "parameters")

# ---- training
@torch.no_grad()
def estimate_loss():
    model.eval()
    result = {}
    for split in ("train", "val"):
        losses = [model(*get_batch(split))[1].item() for _ in range(50)]
        result[split] = sum(losses) / len(losses)
    model.train()
    return result

optimizer = torch.optim.AdamW(model.parameters(), lr=learning_rate)
for step in range(steps + 1):
    if step % 500 == 0:
        loss = estimate_loss()
        print(f"{step:5d}  train {loss['train']:.2f}  val {loss['val']:.2f}")
    _, loss = model(*get_batch("train"))
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

# ---- writing
@torch.no_grad()
def generate(prompt, length, temperature=0.8):
    ids = torch.tensor([encode(prompt)])
    for _ in range(length):
        logits, _ = model(ids[:, -block_size:])
        probabilities = F.softmax(logits[:, -1] / temperature, dim=-1)
        next_id = torch.multinomial(probabilities, num_samples=1)
        ids = torch.cat([ids, next_id], dim=1)
    return decode(ids[0].tolist())

print(generate("ROMEO:", 400))
