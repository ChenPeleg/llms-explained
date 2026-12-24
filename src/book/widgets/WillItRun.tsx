import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame, Slider } from './kit';

/** Billions of parameters; layers × KV heads × head size of Llama models. */
const MODELS = {
    '1B': { billions: 1.23, cache: 16 * 8 * 64 },
    '3B': { billions: 3.21, cache: 28 * 8 * 128 },
    '8B': { billions: 8.03, cache: 32 * 8 * 128 },
    '70B': { billions: 70.6, cache: 80 * 8 * 128 },
};
const MEMORY = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192];
const OVERHEAD = 0.8;

const WillItRun = () => {
    const { l } = useLocalized();
    const [name, setName] = useState<keyof typeof MODELS>('8B');
    const [bits, setBits] = useState('4');
    const [context, setContext] = useState(13);
    const [size, setSize] = useState(1);
    const { billions, cache } = MODELS[name];
    const weights = (billions * Number(bits) * (bits === '16' ? 1 : 1.1)) / 8;
    // Keys and values, two bytes each.
    const kv = (cache * 2 * 2 * 2 ** context) / 1e9;
    const total = weights + kv + OVERHEAD;
    const memory = MEMORY[size];
    const fits = total <= memory;

    return (
        <Frame
            title={l('Does it run on my device?', 'האם זה ירוץ אצלי?')}
            hint={l(
                'Estimates for Llama 3 models. Enter only memory that is really free.',
                'הערכות עבור מודלי Llama 3. הזינו רק זיכרון שבאמת פנוי.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-4">
                <Choice
                    label={l('Model', 'מודל')}
                    value={name}
                    onChange={setName}
                    options={(
                        Object.keys(MODELS) as (keyof typeof MODELS)[]
                    ).map((value) => ({ value, label: value }))}
                />
                <Choice
                    label={l('Bits', 'ביטים')}
                    value={bits}
                    onChange={setBits}
                    options={['16', '8', '4'].map((value) => ({
                        value,
                        label: `${value} ${l('bits', 'ביטים')}`,
                    }))}
                />
            </div>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Free memory', 'זיכרון פנוי')}
                    value={size}
                    min={0}
                    max={MEMORY.length - 1}
                    format={(v) => `${MEMORY[v]} GB`}
                    onChange={setSize}
                />
                <Slider
                    label={l(
                        'Length of the conversation, in tokens',
                        'אורך השיחה, בטוקנים'
                    )}
                    value={context}
                    min={10}
                    max={17}
                    format={(v) => (2 ** v).toLocaleString('en')}
                    onChange={setContext}
                />
            </div>
            <div className="mb-4 space-y-2">
                {(
                    [
                        [l('Weights', 'משקלים'), weights],
                        ['KV-cache', kv],
                        [l('Other', 'אחר'), OVERHEAD],
                        [l('Total', 'סך הכול'), total],
                    ] as const
                ).map(([label, value]) => (
                    <Bar
                        key={label}
                        label={label}
                        fraction={Math.min(1, value / memory)}
                        value={`${value.toFixed(1)} GB`}
                    />
                ))}
            </div>
            <p
                aria-live="polite"
                className={`font-semibold ${fits ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}
            >
                {fits
                    ? l('Yes, it fits.', 'כן, זה נכנס.')
                    : l(
                          'No. Try fewer bits, a smaller model or a shorter conversation.',
                          'לא. נסו פחות ביטים, מודל קטן יותר או שיחה קצרה יותר.'
                      )}
            </p>
        </Frame>
    );
};

export default WillItRun;
