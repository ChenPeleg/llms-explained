import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

const PowerLawPlot = () => {
    const { l } = useLocalized();
    const [axes, setAxes] = useState<'linear' | 'log'>('linear');
    const [k, setK] = useState(0.3);
    const f = (x: number) => x ** -k;
    const points = Array.from({ length: 201 }, (_, i) =>
        axes === 'linear' ? 1 + (i / 200) * 9999 : 10 ** (i / 50)
    );
    const toX = (x: number) =>
        15 + 370 * (axes === 'linear' ? (x - 1) / 9999 : Math.log10(x) / 4);
    const toY = (y: number) =>
        axes === 'linear' ? 140 - y * 125 : 15 - (Math.log10(y) / 4) * 125;

    return (
        <Frame
            title={l('One law, two views', 'חוק אחד, שני מבטים')}
            hint={l(
                'The horizontal axis runs from 1 to 10,000 in both cases.',
                'הציר האופקי הולך מ-1 עד 10,000 בשני המקרים.'
            )}
        >
            <Choice
                label={l('Axes', 'צירים')}
                value={axes}
                onChange={setAxes}
                options={[
                    {
                        value: 'linear',
                        label: l('Ordinary axes', 'צירים רגילים'),
                    },
                    {
                        value: 'log',
                        label: l('Logarithmic axes', 'צירים לוגריתמיים'),
                    },
                ]}
            />
            <svg
                viewBox="0 0 400 155"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l('Plot of the power law', 'תרשים של חוק החזקה')}
            >
                <path
                    d="M15 10V140H385"
                    fill="none"
                    className="stroke-gray-400"
                />
                <polyline
                    points={points
                        .map((x) => `${toX(x)},${toY(f(x))}`)
                        .join(' ')}
                    fill="none"
                    strokeWidth="3"
                    className="stroke-blue-500"
                />
                {[1, 10, 100, 1000, 10000].map((x) => (
                    <circle
                        key={x}
                        cx={toX(x)}
                        cy={toY(f(x))}
                        r="4.5"
                        className="fill-red-500"
                    />
                ))}
            </svg>
            <Slider
                label={l('Exponent k', 'המעריך k')}
                value={k}
                min={0.05}
                max={1}
                step={0.05}
                format={(value) => value.toFixed(2)}
                onChange={setK}
            />
            <div className="mt-4 grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('After 10 times more', 'אחרי פי 10 יותר')}
                    value={`×${f(10).toFixed(2)}`}
                />
                <Stat
                    label={l('Needed to halve it', 'נדרש כדי לחצות')}
                    value={`×${Math.round(2 ** (1 / k)).toLocaleString('en')}`}
                />
            </div>
        </Frame>
    );
};

export default PowerLawPlot;
