import { useState } from 'react';
import { useLocalized } from '../localized';
import { search } from '../retrieval';
import { Bar, Button, Frame, Slider } from './kit';

const RagDemo = () => {
    const { l, language } = useLocalized();
    const sections = [
        l(
            'Returns: Goods can be returned within 14 days if they are unused. Headphones are excluded for hygienic reasons.',
            'החזרות: אפשר להחזיר מוצרים בתוך 14 יום אם לא נעשה בהם שימוש. אוזניות אינן ניתנות להחזרה מטעמי היגיינה.'
        ),
        l(
            'Delivery: A parcel takes two to four working days. Delivery is free for orders over 50 euros.',
            'משלוח: חבילה מגיעה בתוך שניים עד ארבעה ימי עסקים. המשלוח חינם בהזמנות מעל 50 אירו.'
        ),
        l(
            'Opening hours: The shop is open from Sunday to Thursday, from nine to seven. It is closed on Saturday.',
            'שעות פתיחה: החנות פתוחה מיום ראשון עד חמישי, מתשע עד שבע. בשבת היא סגורה.'
        ),
        l(
            'Warranty: All devices have a warranty of two years. Keep the receipt.',
            'אחריות: לכל המכשירים יש אחריות לשנתיים. שמרו את הקבלה.'
        ),
        l(
            'Payment: We accept cards and bank transfers. Payment in instalments is possible from 200 euros.',
            'תשלום: אנחנו מקבלים כרטיסים והעברות בנקאיות. תשלום בתשלומים אפשרי מ-200 אירו.'
        ),
    ];
    const examples = [
        l('Can I return headphones?', 'אפשר להחזיר אוזניות?'),
        l('How long does delivery take?', 'כמה זמן לוקח משלוח?'),
        l('My screen broke after a year', 'המסך נשבר לי אחרי שנה'),
    ];
    const [typed, setTyped] = useState<{ language: string; text: string }>();
    const [count, setCount] = useState(2);
    const question = typed?.language === language ? typed.text : examples[0];
    const results = search(question, sections);

    return (
        <Frame
            title={l('Ask the shop’s handbook', 'שאלו את המדריך של החנות')}
            hint={l(
                'To keep it small, this demo compares groups of letters instead of real embeddings.',
                'כדי להישאר קטנה, ההדגמה משווה קבוצות אותיות במקום שיכונים אמיתיים.'
            )}
        >
            <input
                dir="auto"
                maxLength={150}
                aria-label={l('Question', 'שאלה')}
                value={question}
                onChange={(event) =>
                    setTyped({ language, text: event.target.value })
                }
                className="w-full rounded-lg border border-gray-300 bg-white p-3 dark:border-gray-600 dark:bg-gray-900"
            />
            <div className="my-3 flex flex-wrap gap-2">
                {examples.map((text) => (
                    <Button
                        key={text}
                        onClick={() => setTyped({ language, text })}
                    >
                        {text}
                    </Button>
                ))}
            </div>
            <Slider
                label={l(
                    'Sections passed on to the model',
                    'קטעים שמועברים למודל'
                )}
                value={count}
                min={1}
                max={5}
                onChange={setCount}
            />
            <ol className="my-4 space-y-3" aria-live="polite">
                {results.map(({ index, score }, rank) => (
                    <li
                        key={index}
                        className={rank < count ? '' : 'opacity-45'}
                    >
                        <Bar
                            label={sections[index].split(':')[0]}
                            fraction={score}
                            value={score.toFixed(2)}
                        />
                    </li>
                ))}
            </ol>
            <p className="mb-1 text-sm font-semibold">
                {l(
                    'This is what the model gets to read',
                    'זה מה שהמודל מקבל לקריאה'
                )}
            </p>
            <div className="space-y-2 rounded-lg bg-gray-50 p-3 text-sm dark:bg-gray-900/40">
                <p>
                    {l('Use only the following text.', 'השתמש רק בטקסט הבא.')}
                </p>
                {results.slice(0, count).map(({ index }) => (
                    <p key={index}>{sections[index]}</p>
                ))}
                <p>
                    <strong>{l('Question', 'שאלה')}:</strong>{' '}
                    <bdi>{question}</bdi>
                </p>
            </div>
        </Frame>
    );
};

export default RagDemo;
