import { useState } from 'react';
import { useLocalized } from '../localized';
import { sum } from '../math';
import { Frame, Slider } from './kit';

const PATTERN = [2, 4, 6, 8, 3, 7];

const LayerNormDemo = () => {
    const { l } = useLocalized();
    const [scale, setScale] = useState(1);
    const [shift, setShift] = useState(0);
    const input = PATTERN.map((value) => value * scale + shift);
    const mean = sum(input) / input.length;
    const deviation = Math.sqrt(
        sum(input.map((value) => (value - mean) ** 2)) / input.length
    );
    const output = input.map((value) => (value - mean) / deviation);

    const chart = (values: number[], range: number, label: string) => (
        <div>
            <p className="mb-1 text-sm font-medium">{label}</p>
            <div
                dir="ltr"
                className="relative flex h-36 gap-1 rounded bg-gray-50 p-1 dark:bg-gray-900/40"
            >
                <div className="absolute inset-x-0 top-1/2 border-t border-gray-400" />
                {values.map((value, i) => {
                    const height = Math.min(1, Math.abs(value) / range) * 50;
                    return (
                        <div key={i} className="relative flex-1">
                            <div
                                className={`absolute inset-x-0 rounded ${value < 0 ? 'bg-amber-500' : 'bg-blue-500'}`}
                                style={{
                                    height: `${height}%`,
                                    [value < 0 ? 'top' : 'bottom']: '50%',
                                }}
                            />
                            <span className="absolute inset-x-0 bottom-0 text-center font-mono text-[10px]">
                                {value.toFixed(1)}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );

    return (
        <Frame
            title={l(
                'Change the input, keep the output',
                'לשנות את הקלט, לשמור על הפלט'
            )}
            hint={l(
                'Stretch or shift the input vector. The normalised vector stays the same.',
                'מתחו או הזיזו את וקטור הקלט. הווקטור המנורמל נשאר זהה.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Stretch', 'מתיחה')}
                    value={scale}
                    min={0.5}
                    max={4}
                    step={0.5}
                    format={(value) => `× ${value}`}
                    onChange={setScale}
                />
                <Slider
                    label={l('Shift', 'הזזה')}
                    value={shift}
                    min={-20}
                    max={20}
                    onChange={setShift}
                />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                {chart(
                    input,
                    40,
                    `${l('Input: mean', 'קלט: ממוצע')} \u200e${mean.toFixed(1)}`
                )}
                {chart(output, 3, l('After LayerNorm', 'אחרי LayerNorm'))}
            </div>
        </Frame>
    );
};

export default LayerNormDemo;
