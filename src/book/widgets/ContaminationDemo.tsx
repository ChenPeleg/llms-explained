import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider } from './kit';

const ContaminationDemo = () => {
    const { l } = useLocalized();
    const [ability, setAbility] = useState(0.5);
    const [leaked, setLeaked] = useState(0.4);
    const [memory, setMemory] = useState(0.9);
    // Leaked questions are either remembered or solved as usual.
    const known = memory + (1 - memory) * ability;
    const old = leaked * known + (1 - leaked) * ability;

    return (
        <Frame
            title={l('Knowing or remembering?', 'לדעת או לזכור?')}
            hint={l(
                'A simple calculation with invented models.',
                'חישוב פשוט עם מודלים מומצאים.'
            )}
        >
            <div className="mb-5 space-y-4">
                <Slider
                    label={l('True ability', 'היכולת האמיתית')}
                    value={ability}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setAbility}
                />
                <Slider
                    label={l(
                        'Questions found in the training data',
                        'שאלות שנמצאות בנתוני האימון'
                    )}
                    value={leaked}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setLeaked}
                />
                <Slider
                    label={l('Of these, remembered', 'מתוכן, נזכרו')}
                    value={memory}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setMemory}
                />
            </div>
            <div className="space-y-2" aria-live="polite">
                <Bar
                    label={l('Known exam', 'בחינה ידועה')}
                    fraction={old}
                    value={percent(old)}
                />
                <Bar
                    label={l('New exam', 'בחינה חדשה')}
                    fraction={ability}
                    value={percent(ability)}
                />
            </div>
            <p className="mt-3 text-sm">
                {l('Points gained without ability', 'נקודות שהושגו בלי יכולת')}:{' '}
                <strong>{Math.round((old - ability) * 100)}</strong>
            </p>
        </Frame>
    );
};

export default ContaminationDemo;
