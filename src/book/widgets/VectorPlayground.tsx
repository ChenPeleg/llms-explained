import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Slider } from './kit';
import { Arrow, Plane } from '../plane';

const VectorPlayground = () => {
    const { l } = useLocalized();
    const [a, setA] = useState(1);
    const [b, setB] = useState(1);
    const [u, v] = [
        [2, 1],
        [-1, 2],
    ];
    const au = [a * u[0], a * u[1]];
    const sum = [au[0] + b * v[0], au[1] + b * v[1]];
    const pair = ([x, y]: number[]) => `(${x.toFixed(1)}, ${y.toFixed(1)})`;

    return (
        <Frame
            title={l('Mix two arrows', 'ערבבו שני חצים')}
            hint={l(
                'Stretch u and v and add them. Can you reach every point?',
                'מתחו את u ואת v וחברו אותם. האם אפשר להגיע לכל נקודה?'
            )}
        >
            <div className="grid items-center gap-5 sm:grid-cols-2">
                <Plane label={pair(sum)}>
                    <Arrow to={au} color="blue" />
                    <Arrow from={au} to={sum} color="amber" />
                    <Arrow to={sum} color="green" thick />
                </Plane>
                <div className="space-y-4">
                    <Slider
                        label={l(
                            'a, stretches u (blue)',
                            'a, מותח את u (כחול)'
                        )}
                        value={a}
                        min={-2}
                        max={2}
                        step={0.1}
                        format={(x) => x.toFixed(1)}
                        onChange={setA}
                    />
                    <Slider
                        label={l(
                            'b, stretches v (amber)',
                            'b, מותח את v (כתום)'
                        )}
                        value={b}
                        min={-2}
                        max={2}
                        step={0.1}
                        format={(x) => x.toFixed(1)}
                        onChange={setB}
                    />
                    <p
                        dir="ltr"
                        className="font-mono text-sm"
                        aria-live="polite"
                    >
                        {a.toFixed(1)}·(2, 1) + {b.toFixed(1)}·(-1, 2)
                        <br />= <strong>{pair(sum)}</strong>
                    </p>
                </div>
            </div>
        </Frame>
    );
};

export default VectorPlayground;
