המשימה שמאחורי GPT,‏ Llama וכמעט כל מודל צ'אט נשמעת פשוטה מדי: *בהינתן הטקסט עד כה, לחזות את הטוקן הבא.* קוראים לזה **מודל שפה סיבתי**.

## טקסט אחד, הרבה תרגילים

טקסט של $T$ טוקנים נותן $T - 1$ תרגילים בבת אחת. מתוך "The cat sat on the mat":

| המודל רואה | הוא אמור לחזות |
|---|---|
| The | cat |
| The cat | sat |
| The cat sat | on |
| The cat sat on | the |
| The cat sat on the | mat |

הודות ל[מיסוך הסיבתי](/attention/causal-mask), כולם מחושבים במעבר אחד. בקוד, המטרות הן פשוט הקלט בהזזה של אחד:

```python
inputs  = tokens[:-1]
targets = tokens[1:]
loss = cross_entropy(model(inputs), targets)
```

## למה משימה כל כך פשוטה מלמדת כל כך הרבה

חשבו מה נדרש כדי לחזות היטב:

- "The keys to the cabinet **are**": דקדוק.
- "The capital of Australia is **Canberra**": עובדות.
- "17 + 25 = **42**": חשבון.
- "…and so the detective pointed at the **gardener**": מעקב אחרי סיפור שלם.

אף אחד לא מבקש את היכולות האלה. הן מועילות להורדת ההפסד, ולכן המודל רוכש אותן ככל שהגודל והנתונים שלו מאפשרים.

:::warning לחזות זה לא לדעת את האמת
המודל לומד מה טקסט *נוטה לומר*. אם טעות נפוצה בנתונים, היא תחזית טובה. זה אחד השורשים של טענות שגויות שנאמרות בביטחון, שמכונות לעיתים קרובות הזיות.
:::

## Teacher forcing

באימון, המודל תמיד רואה את הטוקנים הקודמים *האמיתיים*, גם אם הוא היה חוזה משהו אחר. בשימוש, הוא ממשיך מהפלט של עצמו, כולל הטעויות. הפער הזה הוא אחת הסיבות לכך שטקסטים ארוכים שנוצרו עלולים לסטות.

:::quiz
בטקסט אימון יש 1,000 טוקנים. כמה תחזיות של הטוקן הבא הוא מספק?
- [ ] 1
- [x] 999
- [ ] 500
> כל טוקן חוץ מהראשון משמש כמטרה עבור הטוקנים שלפניו.
:::

## לקריאת המקורות

- Radford and colleagues (2018), [Improving Language Understanding by Generative Pre-Training](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Radford and colleagues (2019), [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
