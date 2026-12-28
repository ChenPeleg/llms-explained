המודל יודע לנחש את התו הבא. כתיבה היא פשוט לעשות את זה שוב ושוב.

## הקוד

```python
@torch.no_grad()
def generate(prompt, length, temperature=0.8):
    ids = torch.tensor([encode(prompt)])
    for _ in range(length):
        logits, _ = model(ids[:, -block_size:])
        probabilities = F.softmax(logits[:, -1] / temperature, dim=-1)
        next_id = torch.multinomial(probabilities, num_samples=1)
        ids = torch.cat([ids, next_id], dim=1)
    return decode(ids[0].tolist())
```

:::steps
### להסתכל אחורה
המודל מקבל לכל היותר את 64 התווים האחרונים. יותר מזה הוא לא יכול לקלוט.
### רק המקום האחרון
הוא מחשב ציונים לכל מקום. לכתיבה חשוב רק האחרון.
### טמפרטורה
[חלוקה בטמפרטורה](/inference/temperature) הופכת את הבחירה לנועזת או לזהירה יותר.
### להגריל
`multinomial` בוחר באקראי, ביחס להסתברויות.
### לצרף
התו החדש הופך לחלק מהטקסט, והכול מתחיל מההתחלה.
:::

## מרעש לשייקספיר

זה מה שהמודל המוכן כתב כשקיבל `ROMEO:`

```
ROMEO:
Is prisoner seems him elextrable the prince,
And latter were her made tyrannown.

Servant:
What thou have you so say thou notherst,
But nace hath bleeding before the from time.
Have a strop not home in thy dover.
```

אין לזה משמעות, אבל ראו מה המודל גילה מתווים בודדים בלבד: שמות באותיות גדולות עם נקודתיים אחריהם, שורה חדשה לכל דובר, שורות באורך סביר, וברובן מילים אמיתיות באנגלית. אף אחד לא סיפר לו שיש דבר כזה מילים.

:::note איטי בכוונה
לכל תו חדש הקוד הזה מחשב שוב את כל ההקשר. מערכות אמיתיות שומרות את התוצאות של התווים הקודמים ב[מטמון KV](/attention/kv-cache).
:::

:::tip טקסט משלכם
שימו כל קובץ טקסט במקום `input.txt`: רומן, מילות שירים, מתכונים, עברית או אנגלית. כדאי שיהיו בו לפחות כמה מאות אלפי תווים. אם אתם מפרסמים את התוצאה, זכרו שמודלים קטנים עלולים לחזור מילה במילה על חלקים מטקסט האימון.
:::

:::quiz
למה הקוד משתמש רק ב-logits[:, -1]?
- [ ] במקומות האחרים יש שגיאות
- [x] רק המקום האחרון חוזה תו שעוד לא קיים
- [ ] כדי שהטקסט יהיה מגוון יותר
> המקומות האחרים חוזים תווים שכבר ידועים. באימון הם מועילים, בכתיבה לא.
:::
