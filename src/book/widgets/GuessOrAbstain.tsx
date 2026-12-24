import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Frame, Slider, Stat } from './kit';

const GuessOrAbstain = () => {
    const { l } = useLocalized();
    const [sure, setSure] = useState(0.3);
    const [penalty, setPenalty] = useState(0);
    const expected = sure - (1 - sure) * penalty;
    const threshold = penalty / (1 + penalty);

    return (
        <Frame
            title={l('Answer or stay silent?', 'לענות או לשתוק?')}
            hint={l(
                'A right answer brings 1 point, silence 0.',
                'תשובה נכונה מביאה נקודה אחת, שתיקה 0.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('How sure is the model?', 'כמה המודל בטוח?')}
                    value={sure}
                    min={0.05}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setSure}
                />
                <Slider
                    label={l(
                        'Penalty for a wrong answer',
                        'קנס על תשובה שגויה'
                    )}
                    value={penalty}
                    min={0}
                    max={9}
                    step={0.5}
                    onChange={setPenalty}
                />
            </div>
            <div className="mb-3 grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Expected points for answering',
                        'נקודות צפויות אם עונים'
                    )}
                    value={`\u200e${expected.toFixed(2)}`}
                />
                <Stat
                    label={l('Answering pays off above', 'משתלם לענות מעל')}
                    value={percent(threshold)}
                />
            </div>
            <p className="font-semibold">
                {expected > 1e-9
                    ? l('Better answer.', 'עדיף לענות.')
                    : expected < -1e-9
                      ? l(
                            'Better say "I don’t know".',
                            'עדיף לומר "אני לא יודע".'
                        )
                      : l('It makes no difference.', 'זה לא משנה.')}
            </p>
        </Frame>
    );
};

export default GuessOrAbstain;
