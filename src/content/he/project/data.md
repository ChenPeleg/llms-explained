מודל מחשב במספרים. לכן המשימה הראשונה היא להפוך את הטקסט למספרים, ואחר כך לתרגילים.

## מספר לכל תו

אנחנו משתמשים ב[טוקנייזר](/tokenization) הפשוט ביותר שיש: כל תו הוא טוקן. בטקסט של שייקספיר יש 65 תווים שונים.

```python
text = open("input.txt", encoding="utf-8").read()
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
itos = {i: c for c, i in stoi.items()}
encode = lambda s: [stoi[c] for c in s]
decode = lambda ids: "".join(itos[i] for i in ids)
```

`encode` הופכת טקסט למספרים, ו-`decode` הופכת מספרים בחזרה לטקסט. מודל גדול היה משתמש כאן ב[תת-מילים](/tokenization/bpe). עבורנו יש לתווים יתרון: אוצר המילים זעיר, וכך גם המודל.

## לשמור משהו למבחן

```python
data = torch.tensor(encode(text))
n = int(0.9 * len(data))
train_data, val_data = data[:n], data[n:]
```

המודל לומד מ-90 האחוזים הראשונים. את 10 האחוזים האחרונים הוא לא רואה באימון אף פעם. בעזרתם בודקים אם הוא באמת למד משהו או רק [משנן](/training/overfitting).

## לגזור תרגילים

:::widget BatchMaker

התשובות לא דורשות אדם. הן אותו טקסט, מוזז בתו אחד. ובקטע של 64 תווים יש 64 תרגילים: לנחש את התו השני מהראשון, את השלישי משני הראשונים, וכן הלאה.

```python
def get_batch(split):
    source = train_data if split == "train" else val_data
    starts = torch.randint(len(source) - block_size, (batch_size,))
    x = torch.stack([source[i : i + block_size] for i in starts])
    y = torch.stack([source[i + 1 : i + block_size + 1] for i in starts])
    return x, y
```

כל קריאה בוחרת 32 מקומות אקראיים ומחזירה שתי טבלאות של 32 × 64 מספרים: השאלות `x` והתשובות `y`.

:::tip נסו בעצמכם
הדפיסו את `decode(x[0].tolist())` ואת `decode(y[0].tolist())`. אתם אמורים לראות אותה שורה פעמיים, מוזזת בתו אחד. בדיקות כאלה מוצאות את רוב הטעויות לפני שהן עולות לכם שעה של אימון.
:::

:::quiz
למה y הוא אותו טקסט כמו x, מוזז באחד?
- [ ] כדי שהמודל יראה כל טקסט פעמיים
- [x] כי התשובה הנכונה בכל מקום היא התו הבא
- [ ] כדי לחסוך זיכרון
> במקום 5 של y עומד התו שבא אחרי חמשת התווים הראשונים של x. את זה המודל צריך לנחש.
:::
