import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

/** Memory bandwidth in GB/s, 16-bit speed in 10^12 FLOPs, memory in GB. */
const DEVICES = {
    laptop: { bandwidth: 120, speed: 4, memory: 24 },
    rtx4090: { bandwidth: 1008, speed: 82, memory: 24 },
    h100: { bandwidth: 3350, speed: 989, memory: 80 },
};

const LatencyCalculator = () => {
    const { l } = useLocalized();
    const [device, setDevice] = useState<keyof typeof DEVICES>('rtx4090');
    const [bits, setBits] = useState('8');
    const [billions, setBillions] = useState(8);
    const [prompt, setPrompt] = useState(2000);
    const [answer, setAnswer] = useState(300);

    const { bandwidth, speed, memory } = DEVICES[device];
    const size = (billions * Number(bits)) / 8;
    const prefill = (2 * billions * 1e9 * prompt) / (speed * 1e12);
    const rate = bandwidth / size;
    const decode = answer / rate;
    const seconds = (value: number) =>
        `${value.toFixed(value < 1 ? 2 : 1)} ${l('s', 'שנ׳')}`;

    return (
        <Frame
            title={l('Where does the time go?', 'לאן הולך הזמן?')}
            hint={l(
                'Best case for a single user, calculated from the device data.',
                'המקרה הטוב ביותר למשתמש יחיד, מחושב מנתוני המכשיר.'
            )}
        >
            <div className="mb-4 space-y-4">
                <Choice
                    label={l('Device', 'מכשיר')}
                    value={device}
                    onChange={setDevice}
                    options={[
                        {
                            value: 'laptop',
                            label: l('Typical laptop', 'מחשב נייד טיפוסי'),
                        },
                        { value: 'rtx4090', label: 'RTX 4090' },
                        { value: 'h100', label: 'H100' },
                    ]}
                />
                <Choice
                    label={l('Bits per weight', 'ביטים למשקל')}
                    value={bits}
                    onChange={setBits}
                    options={['4', '8', '16'].map((value) => ({
                        value,
                        label: value,
                    }))}
                />
                <Slider
                    label={l('Parameters, in billions', 'פרמטרים, במיליארדים')}
                    value={billions}
                    min={1}
                    max={70}
                    onChange={setBillions}
                />
                <Slider
                    label={l('Prompt tokens', 'טוקנים בפרומפט')}
                    value={prompt}
                    min={100}
                    max={50000}
                    step={100}
                    format={(value) => value.toLocaleString('en')}
                    onChange={setPrompt}
                />
                <Slider
                    label={l('Answer tokens', 'טוקנים בתשובה')}
                    value={answer}
                    min={10}
                    max={2000}
                    step={10}
                    format={(value) => value.toLocaleString('en')}
                    onChange={setAnswer}
                />
            </div>
            <div className="mb-1 flex h-6 overflow-hidden rounded">
                <div
                    className="bg-amber-500"
                    style={{
                        width: `${(prefill / (prefill + decode)) * 100}%`,
                    }}
                />
                <div className="grow bg-blue-500" />
            </div>
            <p className="mb-4 flex gap-4 text-xs">
                <span className="flex items-center gap-1">
                    <span className="size-3 rounded-sm bg-amber-500" />
                    <bdi>prefill</bdi> {seconds(prefill)}
                </span>
                <span className="flex items-center gap-1">
                    <span className="size-3 rounded-sm bg-blue-500" />
                    <bdi>decode</bdi> {seconds(decode)}
                </span>
            </p>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Tokens per second', 'טוקנים בשנייה')}
                    value={rate.toFixed(rate < 10 ? 1 : 0)}
                />
                <Stat
                    label={l('Size of the weights', 'גודל המשקלים')}
                    value={`${size.toFixed(1)} GB`}
                />
            </div>
            {size > memory && (
                <p className="mt-3 text-sm font-medium text-red-700 dark:text-red-400">
                    {l(
                        `The weights do not fit into the ${memory} GB of this device.`,
                        `המשקלים לא נכנסים ל-${memory} GB של המכשיר הזה.`
                    )}
                </p>
            )}
        </Frame>
    );
};

export default LatencyCalculator;
