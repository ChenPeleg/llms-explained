כמה עבודה דורש אימון של מודל? סופרים אותה ב-**FLOPs**, פעולות נקודה צפה: חיבורים או כפלים בודדים.

## נוסחה לגב המעטפה

עבור כל טוקן, כל פרמטר משתתף בערך בכפל אחד ובחיבור אחד במעבר קדימה. [המעבר לאחור](/training/backpropagation) עולה בערך פי שניים. זה נותן $2 + 4 = 6$:

$$
C \approx 6 \times N \times D
$$

**דוגמה: GPT-3.** עם 175 מיליארד פרמטרים ו-300 מיליארד טוקנים: $6 \cdot 1.75 \cdot 10^{11} \cdot 3 \cdot 10^{11} \approx 3.15 \cdot 10^{23}$. המאמר עצמו מדווח על $3.14 \cdot 10^{23}$.

## מ-FLOPs לימים ולכסף

:::widget TrainingCost

הניצולת חשובה. דף הנתונים של GPU מציין שיא שלעולם לא מושג בפועל. ההמתנה לזיכרון ול-GPU אחרים עולה לעיתים קרובות יותר מחצי.

## כמה מודלים מוכרים

| מודל | שנה | חישוב ב-FLOPs |
|---|---|---|
| GPT-3 175B | 2020 | $3.1 \times 10^{23}$ |
| Chinchilla 70B | 2022 | $5.9 \times 10^{23}$ |
| Llama 3.1 405B | 2024 | $3.8 \times 10^{25}$ |

מ-GPT-3 ועד Llama 3.1 405B, הגורם הוא בערך 120. לפי Epoch AI, החישוב של המודלים המובילים גדל בערך פי ארבעה עד חמישה בכל שנה מאז 2010.

:::note ההרצה האחרונה היא לא כל החשבון
על זה נוספים ניסויים קטנים רבים, הרצות שנכשלו, הכנת נתונים ומשכורות. עלויות שמתפרסמות מתייחסות בדרך כלל רק להרצה האחרונה.
:::

:::quiz
הכפלתם גם את מספר הפרמטרים וגם את מספר הטוקנים. פי כמה גדל החישוב?
- [ ] פי שניים
- [x] פי ארבעה
- [ ] פי שישה
> $6 \cdot 2N \cdot 2D = 4 \cdot 6ND$.
:::

## לקריאת המקורות

- Brown and colleagues (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), appendix D
- Epoch AI (2024), [Training compute of frontier AI models grows by 4-5x per year](https://epoch.ai/blog/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year)
- Llama Team (2024), [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
