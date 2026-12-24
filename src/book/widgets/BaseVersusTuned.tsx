import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame } from './kit';

const BaseVersusTuned = () => {
    const { l } = useLocalized();
    const [selected, setSelected] = useState('0');
    const cases = [
        {
            prompt: l('What is the capital of France?', 'מהי בירת צרפת?'),
            base: l(
                'What is the capital of Spain? What is the capital of Italy? Check your answers on page 48.',
                'מהי בירת ספרד? מהי בירת איטליה? בדקו את התשובות בעמוד 48.'
            ),
            tuned: l('The capital of France is Paris.', 'בירת צרפת היא פריז.'),
        },
        {
            prompt: l(
                'Write a short poem about the sea.',
                'כתוב שיר קצר על הים.'
            ),
            base: l(
                'The poem should have at least eight lines. Hand it in by Thursday. 10 points.',
                'על השיר לכלול לפחות שמונה שורות. יש להגיש עד יום חמישי. 10 נקודות.'
            ),
            tuned: l(
                'The waves come in, the waves go out, / they whisper what the day was about.',
                'גל אחד בא וגל אחד הולך, / והים לוחש לי: אני כאן אחריך.'
            ),
        },
        {
            prompt: l('My printer is not working.', 'המדפסת שלי לא עובדת.'),
            base: l(
                'Me too!! Since the last update. Has anyone found a solution? | Posted by user2981 | 3 replies',
                'גם אצלי!! מאז העדכון האחרון. מישהו מצא פתרון? | פורסם על ידי user2981 | 3 תגובות'
            ),
            tuned: l(
                'Let us find the cause. Is the printer switched on, and does it show an error message?',
                'בואו נמצא את הסיבה. האם המדפסת דלוקה, והאם מופיעה הודעת שגיאה?'
            ),
        },
    ];
    const { prompt, base, tuned } = cases[Number(selected)];

    return (
        <Frame
            title={l('Same prompt, two models', 'אותו פרומפט, שני מודלים')}
            hint={l(
                'Written examples of typical behaviour, not live output.',
                'דוגמאות כתובות להתנהגות אופיינית, לא פלט חי.'
            )}
        >
            <Choice
                label={l('Prompt', 'פרומפט')}
                value={selected}
                onChange={setSelected}
                options={cases.map((item, i) => ({
                    value: String(i),
                    label: item.prompt,
                }))}
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
                {[
                    [l('Base model', 'מודל בסיס'), base, 'border-gray-400'],
                    [
                        l('After fine-tuning', 'אחרי כוונון עדין'),
                        tuned,
                        'border-blue-500',
                    ],
                ].map(([title, text, border]) => (
                    <div
                        key={title}
                        className={`rounded-lg border-s-4 bg-gray-50 p-3 dark:bg-gray-900/40 ${border}`}
                    >
                        <p className="mb-1 text-sm font-semibold">{title}</p>
                        <p className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                                {prompt}
                            </span>{' '}
                            {text}
                        </p>
                    </div>
                ))}
            </div>
        </Frame>
    );
};

export default BaseVersusTuned;
