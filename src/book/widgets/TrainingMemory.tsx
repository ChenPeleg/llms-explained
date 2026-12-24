import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

const TrainingMemory = () => {
    const { l } = useLocalized();
    const [billions, setBillions] = useState(7);
    const [gpu, setGpu] = useState('80');
    const parts = [
        {
            name: l(
                'Weights, 32-bit master copy',
                'משקלים, עותק ראשי ב-32 ביט'
            ),
            bytes: 4,
            color: 'bg-blue-500',
        },
        {
            name: l('Weights in 16 bits', 'משקלים ב-16 ביט'),
            bytes: 2,
            color: 'bg-teal-500',
        },
        {
            name: l('Gradients in 16 bits', 'גרדיאנטים ב-16 ביט'),
            bytes: 2,
            color: 'bg-green-500',
        },
        {
            name: l('Adam: averages m and v', 'Adam: הממוצעים m ו-v'),
            bytes: 8,
            color: 'bg-amber-500',
        },
    ];
    const total = parts.reduce((sum, { bytes }) => sum + bytes, 0) * billions;

    return (
        <Frame
            title={l('Memory for training', 'זיכרון לאימון')}
            hint={l(
                'Mixed precision with Adam: 16 bytes for each parameter, before any intermediate results.',
                'דיוק מעורב עם Adam: ‏16 בתים לכל פרמטר, עוד לפני תוצאות הביניים.'
            )}
        >
            <Slider
                label={l('Parameters, in billions', 'פרמטרים, במיליארדים')}
                value={billions}
                min={1}
                max={405}
                onChange={setBillions}
            />
            <div className="my-4">
                <Choice
                    label={l('GPU memory', 'זיכרון GPU')}
                    value={gpu}
                    onChange={setGpu}
                    options={['24', '80', '192'].map((size) => ({
                        value: size,
                        label: `${size} GB`,
                    }))}
                />
            </div>
            <div className="flex h-6 overflow-hidden rounded">
                {parts.map(({ name, bytes, color }) => (
                    <div
                        key={name}
                        className={color}
                        style={{ width: `${(bytes / 16) * 100}%` }}
                    />
                ))}
            </div>
            <ul className="my-3 space-y-1 text-sm">
                {parts.map(({ name, bytes, color }) => (
                    <li key={name} className="flex items-center gap-2">
                        <span className={`size-3 rounded-sm ${color}`} />
                        {name}:{' '}
                        <span dir="ltr" className="font-mono">
                            {(bytes * billions).toLocaleString('en')} GB
                        </span>
                    </li>
                ))}
            </ul>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Together', 'ביחד')}
                    value={`${total.toLocaleString('en')} GB`}
                />
                <Stat
                    label={l(
                        'GPUs needed just to hold it',
                        'GPU נחוצים רק כדי להחזיק את זה'
                    )}
                    value={String(Math.ceil(total / Number(gpu)))}
                />
            </div>
        </Frame>
    );
};

export default TrainingMemory;
