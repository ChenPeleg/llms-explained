import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider } from './kit';

const StepReliability = () => {
    const { l } = useLocalized();
    const [step, setStep] = useState(0.95);
    const [count, setCount] = useState(20);
    const [caught, setCaught] = useState(0.8);
    // A mistake that is noticed is repeated once.
    const checked = step + (1 - step) * caught * step;

    return (
        <Frame
            title={l('How far does it get?', 'כמה רחוק הוא מגיע?')}
            hint={l(
                'With checking, a mistake that is noticed is repaired by one new attempt.',
                'עם בדיקה, שגיאה שמבחינים בה מתוקנת בניסיון חדש אחד.'
            )}
        >
            <div className="mb-5 space-y-4">
                <Slider
                    label={l('Success of a single step', 'הצלחה של צעד בודד')}
                    value={step}
                    min={0.5}
                    max={0.995}
                    step={0.005}
                    format={(v) => percent(v, 1)}
                    onChange={setStep}
                />
                <Slider
                    label={l('Number of steps', 'מספר הצעדים')}
                    value={count}
                    min={1}
                    max={100}
                    onChange={setCount}
                />
                <Slider
                    label={l(
                        'Mistakes that the check notices',
                        'שגיאות שהבדיקה מבחינה בהן'
                    )}
                    value={caught}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setCaught}
                />
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l('The whole task succeeds', 'המשימה כולה מצליחה')}
            </p>
            <div className="space-y-2" aria-live="polite">
                <Bar
                    label={l('Without checking', 'בלי בדיקה')}
                    fraction={step ** count}
                    value={percent(step ** count)}
                />
                <Bar
                    label={l('With checking', 'עם בדיקה')}
                    fraction={checked ** count}
                    value={percent(checked ** count)}
                />
            </div>
        </Frame>
    );
};

export default StepReliability;
