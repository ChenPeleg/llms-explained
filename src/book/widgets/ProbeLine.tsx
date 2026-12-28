import { useMemo, useState } from 'react';
import { useLocalized } from '../localized';
import { bestProbe, layerDots, probeAccuracy } from '../interpretability';
import { percent } from '../math';
import { Button, Choice, Frame, Slider, Stat } from './kit';

const SEPARATION: Record<number, number> = { 1: 0.1, 4: 0.45, 8: 1.1 };

const ProbeLine = () => {
    const { l } = useLocalized();
    const [layer, setLayer] = useState(4);
    const [labels, setLabels] = useState<'real' | 'random'>('real');
    const [angle, setAngle] = useState(120);
    const dots = useMemo(
        () => layerDots(SEPARATION[layer], labels === 'random'),
        [layer, labels]
    );
    const a = (angle * Math.PI) / 180;
    // The line is at right angles to the direction the probe measures.
    const [dx, dy] = [-Math.sin(a) * 4, Math.cos(a) * 4];

    return (
        <Frame
            title={l('Find the dividing line', 'למצוא את הקו המפריד')}
            hint={l(
                'Made-up vectors of 40 words. The shaded side is the one the probe calls "animal".',
                'וקטורים מומצאים של 40 מילים. הצד הצבוע הוא זה שהגשש קורא לו "חיה".'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <div>
                    <p className="mb-1 text-sm font-medium">
                        {l('Layer', 'שכבה')}
                    </p>
                    <Choice
                        label={l('Layer', 'שכבה')}
                        value={layer}
                        onChange={setLayer}
                        options={[1, 4, 8].map((value) => ({
                            value,
                            label: String(value),
                        }))}
                    />
                </div>
                <div>
                    <p className="mb-1 text-sm font-medium">
                        {l('Labels', 'תוויות')}
                    </p>
                    <Choice
                        label={l('Labels', 'תוויות')}
                        value={labels}
                        onChange={setLabels}
                        options={[
                            { value: 'real', label: l('Real', 'אמיתיות') },
                            { value: 'random', label: l('Random', 'אקראיות') },
                        ]}
                    />
                </div>
            </div>
            <svg
                viewBox="-3 -2 6 4"
                className="mb-4 w-full rounded bg-gray-50 dark:bg-gray-900/40"
                role="img"
                aria-label={l(
                    'Dots for animals and tools with a dividing line',
                    'נקודות של חיות וכלי עבודה עם קו מפריד'
                )}
            >
                <polygon
                    points={[
                        [dx, dy],
                        [-dx, -dy],
                        [-dx + Math.cos(a) * 8, -dy + Math.sin(a) * 8],
                        [dx + Math.cos(a) * 8, dy + Math.sin(a) * 8],
                    ]
                        .map((p) => p.join(','))
                        .join(' ')}
                    fill="#f59e0b"
                    opacity="0.2"
                />
                <line
                    x1={dx}
                    y1={dy}
                    x2={-dx}
                    y2={-dy}
                    stroke="#db2777"
                    strokeWidth="0.04"
                />
                {dots.map(({ x, y, group }, i) =>
                    group ? (
                        <circle key={i} cx={x} cy={y} r="0.08" fill="#d97706" />
                    ) : (
                        <rect
                            key={i}
                            x={x - 0.07}
                            y={y - 0.07}
                            width="0.14"
                            height="0.14"
                            fill="#3b82f6"
                        />
                    )
                )}
            </svg>
            <p className="mb-4 flex gap-5 text-sm">
                <span>
                    <span className="text-amber-600">●</span>{' '}
                    {l('Animal', 'חיה')}
                </span>
                <span>
                    <span className="text-blue-500">■</span>{' '}
                    {l('Tool', 'כלי עבודה')}
                </span>
            </p>
            <Slider
                label={l('Direction of the probe', 'כיוון הגשש')}
                value={angle}
                min={0}
                max={359}
                format={(v) => `${v}°`}
                onChange={setAngle}
            />
            <div className="mt-4 flex items-center gap-4" aria-live="polite">
                <Stat
                    label={l('Correctly sorted', 'מוינו נכון')}
                    value={percent(probeAccuracy(dots, angle))}
                />
                <Button primary onClick={() => setAngle(bestProbe(dots))}>
                    {l('Find the best', 'למצוא את הטוב ביותר')}
                </Button>
            </div>
        </Frame>
    );
};

export default ProbeLine;
