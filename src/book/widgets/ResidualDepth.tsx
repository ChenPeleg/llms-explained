import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Slider } from './kit';

const FACTOR = 0.8;
const FLOOR = 1e-6;
/** How far each layer's own path deviates, in the network with shortcuts. */
const RESIDUAL_FACTOR = (layer: number) => 1 + 0.06 * Math.sin(layer * 2.4);

const logFraction = (value: number) =>
    Math.max(0, 1 - Math.log10(Math.max(value, FLOOR)) / Math.log10(FLOOR));

const ResidualDepth = () => {
    const { l } = useLocalized();
    const [layers, setLayers] = useState(24);
    // Gradient arriving at each layer, travelling back from the last one.
    const plain: number[] = [];
    const residual: number[] = [];
    let plainValue = 1;
    let residualValue = 1;
    for (let layer = layers; layer >= 1; layer--) {
        plain.unshift(plainValue);
        residual.unshift(residualValue);
        plainValue *= FACTOR;
        residualValue *= RESIDUAL_FACTOR(layer);
    }

    const chart = (values: number[], label: string, color: string) => (
        <div>
            <p className="mb-1 text-sm font-medium">{label}</p>
            <div
                dir="ltr"
                className="flex h-24 items-end gap-0.5 rounded bg-gray-50 p-1 dark:bg-gray-900/40"
                role="img"
                aria-label={`${label}: ${values[0].toPrecision(2)}`}
            >
                {values.map((value, i) => (
                    <div
                        key={i}
                        className={`flex-1 rounded-t ${color}`}
                        style={{
                            height: `${Math.min(1, logFraction(value)) * 100}%`,
                        }}
                    />
                ))}
            </div>
            <p className="mt-1 text-xs">
                {l('Reaching layer 1:', 'מגיע לשכבה 1:')}{' '}
                <span dir="ltr" className="font-mono">
                    {values[0].toPrecision(2)}
                </span>
            </p>
        </div>
    );

    return (
        <Frame
            title={l(
                'How much signal reaches the first layer?',
                'כמה מהאות מגיע לשכבה הראשונה?'
            )}
            hint={l(
                'A simplified model: each plain layer keeps 80% of the gradient, while each residual layer changes it by a few percent. The first layer is on the left; heights use a logarithmic scale.',
                'מודל מפושט: כל שכבה רגילה שומרת 80% מהגרדיאנט, וכל שכבה שיורית משנה אותו באחוזים בודדים. השכבה הראשונה משמאל; הגבהים בסקאלה לוגריתמית.'
            )}
        >
            <Slider
                label={l('Number of layers', 'מספר השכבות')}
                value={layers}
                min={2}
                max={60}
                onChange={setLayers}
            />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {chart(plain, l('Plain network', 'רשת רגילה'), 'bg-red-400')}
                {chart(
                    residual,
                    l('With residual connections', 'עם חיבורים שיוריים'),
                    'bg-green-500'
                )}
            </div>
        </Frame>
    );
};

export default ResidualDepth;
