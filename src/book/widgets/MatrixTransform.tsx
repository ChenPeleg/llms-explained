import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Slider, Stat } from './kit';
import { Arrow, Plane } from '../plane';

type Matrix = [number, number, number, number];

/** A letter F, which shows turning and mirroring clearly. */
const SHAPE = [
    [0, 0],
    [0, 3],
    [2, 3],
    [2, 2.4],
    [0.6, 2.4],
    [0.6, 1.8],
    [1.6, 1.8],
    [1.6, 1.2],
    [0.6, 1.2],
    [0.6, 0],
];

const MatrixTransform = () => {
    const { l } = useLocalized();
    const [matrix, setMatrix] = useState<Matrix>([1, 0.5, 0, 1]);
    const [a, b, c, d] = matrix;
    const apply = ([x, y]: number[]) => [a * x + b * y, c * x + d * y];
    const lines = Array.from({ length: 13 }, (_, i) => i - 6).flatMap((i) => [
        [apply([i, -6]), apply([i, 6])],
        [apply([-6, i]), apply([6, i])],
    ]);
    const presets: [string, Matrix][] = [
        [l('Nothing', 'כלום'), [1, 0, 0, 1]],
        [l('Stretch', 'מתיחה'), [1.8, 0, 0, 0.6]],
        [l('Turn', 'סיבוב'), [0.7, -0.7, 0.7, 0.7]],
        [l('Shear', 'הטיה'), [1, 1, 0, 1]],
        [l('Mirror', 'שיקוף'), [-1, 0, 0, 1]],
        [l('Flatten', 'השטחה'), [1, 0.5, 1, 0.5]],
    ];

    return (
        <Frame
            title={l(
                'Bend the plane, keep the lines straight',
                'לשנות את המישור, לשמור על קווים ישרים'
            )}
            hint={l(
                'The letter F shows what happens to a shape. The arrows are the two columns.',
                'האות F מראה מה קורה לצורה. החצים הם שתי העמודות.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {presets.map(([name, value]) => (
                    <Button key={name} onClick={() => setMatrix(value)}>
                        {name}
                    </Button>
                ))}
            </div>
            <div className="grid items-center gap-5 sm:grid-cols-2">
                <Plane label={matrix.join(' ')}>
                    {lines.map(([p, q], i) => (
                        <line
                            key={i}
                            x1={p[0]}
                            y1={p[1]}
                            x2={q[0]}
                            y2={q[1]}
                            strokeWidth="0.03"
                            className="stroke-blue-300 dark:stroke-blue-800"
                        />
                    ))}
                    <polygon
                        points={SHAPE.map((p) => apply(p).join(',')).join(' ')}
                        className="fill-purple-500/60"
                    />
                    <Arrow to={[a, c]} color="green" thick />
                    <Arrow to={[b, d]} color="amber" thick />
                </Plane>
                <div>
                    <div
                        dir="ltr"
                        className="mb-4 grid grid-cols-2 gap-x-5 gap-y-3 border-x-2 border-gray-500 px-3"
                    >
                        {matrix.map((value, i) => (
                            <Slider
                                key={i}
                                label={['a', 'b', 'c', 'd'][i]}
                                value={value}
                                min={-2}
                                max={2}
                                step={0.1}
                                format={(x) => x.toFixed(1)}
                                onChange={(next) =>
                                    setMatrix(
                                        matrix.map((old, j) =>
                                            i === j ? next : old
                                        ) as Matrix
                                    )
                                }
                            />
                        ))}
                    </div>
                    <div aria-live="polite">
                        <Stat
                            label={l(
                                'Areas grow by this factor (the determinant)',
                                'השטחים גדלים פי (הדטרמיננטה)'
                            )}
                            value={(
                                Math.round((a * d - b * c) * 100) / 100 || 0
                            ).toFixed(2)}
                        />
                    </div>
                </div>
            </div>
        </Frame>
    );
};

export default MatrixTransform;
