import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { scientific, short, trainingCompute } from '../scaling';
import { Button, Frame, Slider, Stat } from './kit';

/** Peak of an NVIDIA H100 in 16-bit arithmetic, in FLOPs per second. */
const PEAK = 989e12;

const TrainingCost = () => {
    const { l } = useLocalized();
    const [size, setSize] = useState(10);
    const [tokens, setTokens] = useState(12.3);
    const [gpus, setGpus] = useState(3);
    const [utilisation, setUtilisation] = useState(0.4);
    const [price, setPrice] = useState(2.5);

    const compute = trainingCompute(10 ** size, 10 ** tokens);
    const gpuHours = compute / (PEAK * utilisation) / 3600;
    const days = gpuHours / 10 ** gpus / 24;
    const presets = [
        { name: 'GPT-3 175B', n: 175e9, d: 300e9 },
        { name: 'Llama 3 8B', n: 8e9, d: 15e12 },
        { name: 'Llama 3.1 405B', n: 405e9, d: 15.6e12 },
    ];

    return (
        <Frame
            title={l('Bill for a training run', 'חשבון להרצת אימון')}
            hint={l(
                'Assumes H100 GPUs. The price is an example; set your own.',
                'בהנחה של GPU מסוג H100. המחיר הוא דוגמה; קבעו אחד משלכם.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {presets.map(({ name, n, d }) => (
                    <Button
                        key={name}
                        onClick={() => {
                            setSize(Math.log10(n));
                            setTokens(Math.log10(d));
                        }}
                    >
                        <bdi>{name}</bdi>
                    </Button>
                ))}
            </div>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Parameters', 'פרמטרים')}
                    value={size}
                    min={8}
                    max={12.5}
                    step={0.01}
                    format={(v) => short(10 ** v)}
                    onChange={setSize}
                />
                <Slider
                    label={l('Tokens', 'טוקנים')}
                    value={tokens}
                    min={10}
                    max={14}
                    step={0.01}
                    format={(v) => short(10 ** v)}
                    onChange={setTokens}
                />
                <Slider
                    label={l('Number of GPUs', 'מספר GPU')}
                    value={gpus}
                    min={0}
                    max={5}
                    step={0.1}
                    format={(v) => short(10 ** v)}
                    onChange={setGpus}
                />
                <Slider
                    label={l('Utilisation', 'ניצולת')}
                    value={utilisation}
                    min={0.1}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setUtilisation}
                />
                <Slider
                    label={l('Price of a GPU hour', 'מחיר לשעת GPU')}
                    value={price}
                    min={0.5}
                    max={10}
                    step={0.1}
                    format={(v) => `$${v.toFixed(2)}`}
                    onChange={setPrice}
                />
            </div>
            <div className="grid grid-cols-3 gap-2" aria-live="polite">
                <Stat label="FLOPs" value={scientific(compute)} />
                <Stat
                    label={l('Days', 'ימים')}
                    value={
                        days < 10
                            ? days.toFixed(1)
                            : Math.round(days).toLocaleString('en')
                    }
                />
                <Stat
                    label={l('Cost', 'עלות')}
                    value={`$${short(Math.max(1, gpuHours * price))}`}
                />
            </div>
        </Frame>
    );
};

export default TrainingCost;
