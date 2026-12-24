import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider } from './kit';

/** The chance to spot an error falls with the length of what is read. */
const spot = (pages: number, skill: number) => Math.exp(-pages / skill);

const CheckTheParts = () => {
    const { l } = useLocalized();
    const [pages, setPages] = useState(60);
    const [parts, setParts] = useState(6);
    const [gaps, setGaps] = useState(0.1);
    const whole = spot(pages, 30);
    // An error between the parts is only visible to someone who sees both.
    const split = (1 - gaps) * spot(pages / parts, 30);

    return (
        <Frame
            title={l(
                'Check everything or piece by piece?',
                'לבדוק הכול או חלק אחר חלק?'
            )}
            hint={l(
                'A simple assumed model of an attentive but tired person.',
                'מודל פשוט ומשוער של אדם קשוב אך עייף.'
            )}
        >
            <div className="mb-5 space-y-4">
                <Slider
                    label={l('Pages of work', 'עמודי העבודה')}
                    value={pages}
                    min={1}
                    max={200}
                    onChange={setPages}
                />
                <Slider
                    label={l('Divided into parts', 'מחולקים לחלקים')}
                    value={parts}
                    min={1}
                    max={40}
                    onChange={setParts}
                />
                <Slider
                    label={l(
                        'Errors that lie between the parts',
                        'שגיאות שנמצאות בין החלקים'
                    )}
                    value={gaps}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setGaps}
                />
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l('An error is discovered', 'שגיאה מתגלה')}
            </p>
            <div className="space-y-2" aria-live="polite">
                <Bar
                    label={l('Read as a whole', 'נקרא כשלם')}
                    fraction={whole}
                    value={percent(whole)}
                />
                <Bar
                    label={l('Read in parts', 'נקרא בחלקים')}
                    fraction={split}
                    value={percent(split)}
                />
            </div>
        </Frame>
    );
};

export default CheckTheParts;
