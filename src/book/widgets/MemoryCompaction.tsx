import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame, Slider, Stat } from './kit';

const WINDOW = 100;
const PER_STEP = 8;
const START = 10;

const MemoryCompaction = () => {
    const { l } = useLocalized();
    const [method, setMethod] = useState<'none' | 'summary' | 'notes'>('none');
    const [steps, setSteps] = useState(8);
    let used = START;
    let notes = 0;
    let cleared = 0;
    let failedAt = 0;
    for (let step = 1; step <= steps && !failedAt; step++) {
        used += PER_STEP;
        if (method === 'notes') notes += 0.5;
        if (used + notes <= WINDOW) continue;
        if (method === 'none') failedAt = step;
        else {
            // The summary itself needs room and grows with every round.
            cleared++;
            used = START + (method === 'summary' ? 12 + 4 * cleared : 4);
        }
    }
    const share = Math.min(1, (used + notes) / WINDOW);

    return (
        <Frame
            title={l('A long working day', 'יום עבודה ארוך')}
            hint={l(
                'Every step fills 8% of the window. Toy numbers.',
                'כל צעד ממלא 8% מהחלון. מספרים לדוגמה.'
            )}
        >
            <Choice
                label={l('When the window is full', 'כשהחלון מלא')}
                value={method}
                onChange={setMethod}
                options={[
                    { value: 'none', label: l('Do nothing', 'לא לעשות דבר') },
                    { value: 'summary', label: l('Summarise', 'לסכם') },
                    {
                        value: 'notes',
                        label: l('Keep a file of notes', 'לנהל קובץ פתקים'),
                    },
                ]}
            />
            <div className="my-4">
                <Slider
                    label={l('Steps of work', 'צעדי עבודה')}
                    value={steps}
                    min={1}
                    max={60}
                    onChange={setSteps}
                />
            </div>
            <div className="mb-4" aria-live="polite">
                <Bar
                    label={l('Window', 'חלון')}
                    fraction={share}
                    value={`${Math.round(share * 100)}%`}
                />
            </div>
            <div className="mb-3 grid grid-cols-2 gap-2">
                <Stat
                    label={l('Times cleared', 'כמה פעמים פונה')}
                    value={String(cleared)}
                />
                <Stat
                    label={l('Completed steps', 'צעדים שהושלמו')}
                    value={String(failedAt ? failedAt - 1 : steps)}
                />
            </div>
            <p className="text-sm">
                {failedAt
                    ? l(
                          'The window is full. The work stops here.',
                          'החלון מלא. העבודה נעצרת כאן.'
                      )
                    : method === 'summary' && cleared > 1
                      ? l(
                            'A summary of a summary of a summary: details are lost each time.',
                            'תקציר של תקציר של תקציר: בכל פעם הולכים לאיבוד פרטים.'
                        )
                      : method === 'notes' && cleared > 0
                        ? l(
                              'The notes remain word for word, however often the window is cleared.',
                              'הפתקים נשארים מילה במילה, לא משנה כמה פעמים מפנים את החלון.'
                          )
                        : l('There is still room.', 'עדיין יש מקום.')}
            </p>
        </Frame>
    );
};

export default MemoryCompaction;
