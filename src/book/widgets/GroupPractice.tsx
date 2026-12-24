import { useState } from 'react';
import { practise } from '../groupPractice';
import { useLocalized } from '../localized';
import { dot, percent, seededRandom, softmax } from '../math';
import { Bar, Button, Choice, Frame, Stat } from './kit';

const START = [1.2, 0.6, -0.8, 0.2];
const SUCCESS = {
    normal: [0.15, 0.45, 0.85, 0.1],
    impossible: [0, 0, 0, 0],
};

const GroupPractice = () => {
    const { l } = useLocalized();
    const [tasks, setTasks] = useState<keyof typeof SUCCESS>('normal');
    const [logits, setLogits] = useState(START);
    const [rounds, setRounds] = useState(0);
    const habits = [
        l('Answer at once', 'לענות מיד'),
        l('Think briefly', 'לחשוב בקצרה'),
        l('Think and check', 'לחשוב ולבדוק'),
        l('Sound clever', 'להישמע חכם'),
    ];
    const probabilities = softmax(logits);
    const reset = () => {
        setLogits(START);
        setRounds(0);
    };
    const run = (count: number) => {
        let next = logits;
        const random = seededRandom(rounds + 3);
        for (let i = 0; i < count; i++) {
            next = practise(next, SUCCESS[tasks], 16, 0.4, random);
        }
        setLogits(next);
        setRounds(rounds + count);
    };

    return (
        <Frame
            title={l('Four habits, one check', 'ארבעה הרגלים, בדיקה אחת')}
            hint={l(
                'Each round: 16 attempts. Only the result is checked, never the habit.',
                'בכל סיבוב: 16 ניסיונות. בודקים רק את התוצאה, אף פעם לא את ההרגל.'
            )}
        >
            <Choice
                label={l('Tasks', 'משימות')}
                value={tasks}
                onChange={(value) => {
                    setTasks(value);
                    reset();
                }}
                options={[
                    {
                        value: 'normal',
                        label: l('Suitable tasks', 'משימות מתאימות'),
                    },
                    {
                        value: 'impossible',
                        label: l('Far too hard', 'קשות מדי'),
                    },
                ]}
            />
            <div className="my-4 flex flex-wrap gap-2">
                <Button onClick={() => run(1)}>
                    {l('1 round', 'סיבוב אחד')}
                </Button>
                <Button primary onClick={() => run(25)}>
                    {l('25 rounds', '25 סיבובים')}
                </Button>
                <Button onClick={reset}>{l('Start over', 'מההתחלה')}</Button>
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l(
                    'How often the model uses each habit',
                    'כמה המודל משתמש בכל הרגל'
                )}
            </p>
            <div className="mb-4 space-y-2" aria-live="polite">
                {habits.map((name, i) => (
                    <Bar
                        key={name}
                        label={name}
                        fraction={probabilities[i]}
                        value={percent(probabilities[i])}
                    />
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
                <Stat label={l('Rounds', 'סיבובים')} value={String(rounds)} />
                <Stat
                    label={l('Expected success', 'הצלחה צפויה')}
                    value={percent(dot(probabilities, SUCCESS[tasks]))}
                />
            </div>
        </Frame>
    );
};

export default GroupPractice;
