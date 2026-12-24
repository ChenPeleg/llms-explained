import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider, Stat } from './kit';

const RedTeamOdds = () => {
    const { l } = useLocalized();
    const [rarity, setRarity] = useState(3);
    const [tests, setTests] = useState(3);
    const p = 10 ** -rarity;
    const n = Math.round(10 ** tests);
    const found = 1 - (1 - p) ** n;
    const daily = 1e8 * p;

    return (
        <Frame
            title={l('Will the testers find it?', 'האם הבודקים ימצאו את זה?')}
            hint={l(
                'Assumes that each test is an independent attempt.',
                'בהנחה שכל בדיקה היא ניסיון בלתי תלוי.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('The error occurs once in', 'השגיאה קורית פעם ב-')}
                    value={rarity}
                    min={1}
                    max={7}
                    format={(v) => (10 ** v).toLocaleString('en')}
                    onChange={setRarity}
                />
                <Slider
                    label={l('Number of tests', 'מספר הבדיקות')}
                    value={tests}
                    min={0}
                    max={7}
                    step={0.5}
                    format={(v) => Math.round(10 ** v).toLocaleString('en')}
                    onChange={setTests}
                />
            </div>
            <div className="mb-4" aria-live="polite">
                <Bar
                    label={l('Discovered', 'מתגלה')}
                    fraction={found}
                    value={percent(found, found < 0.01 ? 2 : 0)}
                />
            </div>
            <div className="grid grid-cols-2 gap-2">
                <Stat
                    label={l(
                        'If nothing is found, the rate may still be',
                        'אם לא נמצא דבר, השיעור עדיין יכול להיות'
                    )}
                    value={n < 3 ? '100%' : percent(3 / n, n > 3000 ? 4 : 1)}
                />
                <Stat
                    label={l(
                        'Cases per day with 100 million conversations',
                        'מקרים ביום עם 100 מיליון שיחות'
                    )}
                    value={Math.round(daily).toLocaleString('en')}
                />
            </div>
        </Frame>
    );
};

export default RedTeamOdds;
