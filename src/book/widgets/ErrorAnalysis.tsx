import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Button, Frame, Stat } from './kit';

const TOTAL = 50;

const ErrorAnalysis = () => {
    const { l } = useLocalized();
    const [fixed, setFixed] = useState<number[]>([]);
    const kinds = [
        {
            name: l('Invented an order number', 'המציא מספר הזמנה'),
            count: 7,
            cost: 1,
        },
        {
            name: l('Answered in the wrong language', 'ענה בשפה הלא נכונה'),
            count: 4,
            cost: 1,
        },
        {
            name: l('Forgot the return deadline', 'שכח את מועד ההחזרה'),
            count: 2,
            cost: 2,
        },
        { name: l('Impolite tone', 'טון לא מנומס'), count: 1, cost: 2 },
        {
            name: l('Misunderstood irony', 'לא הבין אירוניה'),
            count: 1,
            cost: 5,
        },
    ];
    const wrong = kinds.reduce(
        (sum, { count }, i) => sum + (fixed.includes(i) ? 0 : count),
        0
    );
    const spent = fixed.reduce((sum, i) => sum + kinds[i].cost, 0);

    return (
        <Frame
            title={l('What do you repair first?', 'מה מתקנים קודם?')}
            hint={l(
                'An invented assistant for a shop, tested on 50 cases.',
                'עוזר מומצא של חנות, שנבדק על 50 מקרים.'
            )}
        >
            <ul className="mb-4 space-y-3">
                {kinds.map(({ name, count, cost }, i) => (
                    <li
                        key={name}
                        className="flex flex-wrap items-center gap-2"
                    >
                        <div className="min-w-48 flex-1">
                            <p
                                className={`text-sm ${fixed.includes(i) ? 'line-through' : ''}`}
                            >
                                {name}
                            </p>
                            <Bar
                                label={l('Cases', 'מקרים')}
                                fraction={fixed.includes(i) ? 0 : count / 8}
                                value={fixed.includes(i) ? '0' : String(count)}
                            />
                        </div>
                        <Button
                            disabled={fixed.includes(i)}
                            onClick={() => setFixed([...fixed, i])}
                        >
                            {l('Repair', 'לתקן')} ({l('days', 'ימים')}: {cost})
                        </Button>
                    </li>
                ))}
            </ul>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Correct answers', 'תשובות נכונות')}
                    value={percent((TOTAL - wrong) / TOTAL)}
                />
                <Stat
                    label={l('Days spent', 'ימי עבודה')}
                    value={String(spent)}
                />
            </div>
        </Frame>
    );
};

export default ErrorAnalysis;
