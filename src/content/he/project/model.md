הקשב מוכן. עכשיו מצטרפת אליו רשת הזנה קדימה, ושניהם יחד הם בלוק. ארבעה בלוקים, התחלה וסוף, וה-GPT שלם.

## בלוק

```python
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
```

קודם התווים [מסתכלים זה על זה](/attention), ואז כל אחד [חושב לעצמו](/transformer/feed-forward). ה-`x +` חשוב: כל חלק רק מוסיף משהו ל[זרם השיורי](/transformer/residual-stream) במקום להחליף אותו. ה[נרמול](/transformer/normalization) בא לפני כל חלק.

## המודל כולו

```python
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
```

:::steps
### התחלה
כל תו מקבל וקטור ל*מה* הוא ועוד וקטור ל*איפה* הוא עומד. שניהם מחוברים.
### אמצע
ארבעה בלוקים, זה אחר זה.
### סוף
`self.head` הופך כל וקטור ל-65 ציונים, אחד לכל תו אפשרי הבא.
### טעות
אם נתונות התשובות, `cross_entropy` מחשב את ה[הפסד](/training/loss).
:::

## כמה הוא גדול?

:::widget GptBlueprint

עם ההגדרות של הסקריפט יש למודל 816,705 פרמטרים. ל-GPT-3 יש 175 מיליארד, יותר מפי 200,000, אבל אין בו חלק שונה במהותו.

:::note ראשים לא עולים כלום
שנו את `n_head`: מספר הפרמטרים נשאר זהה. יותר ראשים רק מחלקים את אותם מספרים אחרת.
:::

:::quiz
אתם מכפילים את n_embd מ-128 ל-256. מה קורה לפרמטרים של הקשב ושל ההזנה קדימה?
- [ ] הם מוכפלים פי שניים
- [x] הם גדלים בערך פי ארבעה
- [ ] הם נשארים זהים
> המטריצות הן רוחב × רוחב. אם שני הצדדים מוכפלים, יש פי ארבעה ערכים.
:::
