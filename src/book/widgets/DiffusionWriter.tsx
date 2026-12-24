import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Slider, Stat } from './kit';

const DiffusionWriter = () => {
    const { l } = useLocalized();
    const [step, setStep] = useState(0);
    const [steps, setSteps] = useState(5);
    const words = l(
        'In the morning the fishermen sail out to sea and in the evening they return home with full nets',
        'בבוקר יוצאים הדייגים אל הים הפתוח ובערב הם חוזרים הביתה אל המשפחה עם רשתות מלאות בדגים טריים'
    ).split(' ');
    // Toy certainty: short, frequent words are settled first.
    const order = words
        .map((word, i) => ({ i, certainty: -word.length + ((i * 7) % 5) / 5 }))
        .sort((a, b) => b.certainty - a.certainty)
        .map(({ i }) => i);
    const known = Math.round((step / steps) * words.length);
    const before = Math.round(((step - 1) / steps) * words.length);

    return (
        <Frame
            title={l('Uncover a sentence', 'לחשוף משפט')}
            hint={l(
                'A prepared example. New words in each step are blue.',
                'דוגמה מוכנה. המילים החדשות בכל צעד כחולות.'
            )}
        >
            <p className="mb-4 flex min-h-20 flex-wrap content-start gap-1.5">
                {words.map((word, i) => {
                    const rank = order.indexOf(i);
                    return (
                        <span
                            key={i}
                            className={`rounded px-1.5 py-0.5 ${rank >= known ? 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300' : rank >= before ? 'bg-blue-600 text-white' : ''}`}
                        >
                            {rank < known ? word : '▒▒'}
                        </span>
                    );
                })}
            </p>
            <Slider
                label={l('Number of steps', 'מספר הצעדים')}
                value={steps}
                min={1}
                max={words.length}
                onChange={(value) => {
                    setSteps(value);
                    setStep(0);
                }}
            />
            <div className="my-4 flex gap-2">
                <Button
                    primary
                    disabled={step >= steps}
                    onClick={() => setStep(step + 1)}
                >
                    {l('Next step', 'הצעד הבא')}
                </Button>
                <Button onClick={() => setStep(0)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Words known', 'מילים ידועות')}
                    value={`${known}/${words.length}`}
                />
                <Stat
                    label={l(
                        'Passes, against word by word',
                        'מעברים, לעומת מילה אחר מילה'
                    )}
                    value={`${steps} / ${words.length}`}
                />
            </div>
        </Frame>
    );
};

export default DiffusionWriter;
