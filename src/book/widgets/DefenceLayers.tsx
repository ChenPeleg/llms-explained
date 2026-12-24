import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Frame, Slider } from './kit';

const DefenceLayers = () => {
    const { l } = useLocalized();
    const [stops, setStops] = useState([0.7, 0.8, 0.6, 0.5]);
    const names = [
        l('Trained behaviour', 'התנהגות מאומנת'),
        l('Filter for inputs', 'מסנן לקלט'),
        l('Filter for outputs', 'מסנן לפלט'),
        l('Monitoring', 'מעקב'),
    ];
    const left = stops.map((_, i) =>
        stops.slice(0, i + 1).reduce((rest, s) => rest * (1 - s), 1000)
    );

    return (
        <Frame
            title={l(
                '1,000 attacks against four layers',
                '1,000 התקפות מול ארבע שכבות'
            )}
            hint={l(
                'How much does each layer stop? Toy values.',
                'כמה כל שכבה עוצרת? ערכים לדוגמה.'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                {names.map((name, i) => (
                    <Slider
                        key={name}
                        label={name}
                        value={stops[i]}
                        min={0}
                        max={0.99}
                        step={0.01}
                        format={(v) => `${Math.round(v * 100)}%`}
                        onChange={(v) =>
                            setStops(stops.map((s, j) => (i === j ? v : s)))
                        }
                    />
                ))}
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l('Still getting through after', 'עדיין עוברות אחרי')}
            </p>
            <div className="space-y-2" aria-live="polite">
                {names.map((name, i) => (
                    <Bar
                        key={name}
                        label={name}
                        fraction={left[i] / 1000}
                        value={left[i].toFixed(left[i] < 10 ? 1 : 0)}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default DefenceLayers;
