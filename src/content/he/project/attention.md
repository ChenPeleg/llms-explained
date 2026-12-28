זה הלב של המודל, והחלק עם הכי הרבה טריקים בקוד. ובכל זאת, אלה רק כ-25 שורות.

## הקוד

```python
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
```

## שורה אחר שורה

:::steps
### שלושה תפקידים
`self.qkv` מחשב את [השאילתה, המפתח והערך](/attention/self-attention) בכפל אחד, ו-`chunk` חותך את התוצאה לשלושה.
### כמה ראשים
`view` מחלק את 128 המספרים של כל תו ל-4 [ראשים](/attention/multi-head) של 32 מספרים. `transpose` מעביר את הראשים קדימה, כדי ש-PyTorch יחשב כל אחד בנפרד.
### ציונים
`q @ k.transpose(-2, -1)` משווה כל תו לכל תו אחר. אנחנו [מחלקים בשורש](/attention/scaling) של רוחב הראש.
### המסכה
`masked_fill` קובע מינוס אינסוף לכל הציונים של תווים מאוחרים יותר. אחרי softmax הם הופכים ל-0. זה [המיסוך הסיבתי](/attention/causal-mask).
### לערבב
`softmax(scores) @ v` מסכם את הערכים, משוקללים לפי הקשב.
### שוב ביחד
`reshape` מניח שוב את ארבעת הראשים זה לצד זה, ו-`self.out` מערבב אותם.
:::

## לעקוב אחרי הצורות

רוב השגיאות בקוד כזה קשורות לצורות. רשמו אותן:

| שלב | צורה |
|---|---|
| `x` | 32 × 64 × 128 |
| `q`, `k`, `v` | 32 × 4 × 64 × 32 |
| `scores` | 32 × 4 × 64 × 64 |
| אחרי הערבוב | 32 × 4 × 64 × 32 |
| תוצאה | 32 × 64 × 128 |

לתוצאה יש אותה צורה כמו לקלט. לכן אפשר לערום בלוקים כמה פעמים שרוצים.

:::tip בדקו את המסכה
שנו את התו האחרון בקלט וחשבו שוב. התוצאות בכל המקומות הקודמים חייבות להישאר זהות לגמרי. אם הן משתנות, המודל שלכם רואה את העתיד.
:::

:::quiz
למה ל-scores יש צורה של 64 × 64 לכל ראש?
- [ ] כי יש 64 ראשים
- [x] כי כל אחד מ-64 התווים מדרג כל תו אחר
- [ ] כי בכל וקטור יש 64 מספרים
> שורה לכל תו ששואל, עמודה לכל תו שמסתכלים עליו.
:::
