import { useMemo, useState } from 'react';
import { useLocalized } from '../localized';
import { lowRankApproximation, relativeError } from '../lowRank';
import { percent } from '../math';
import { Choice, Frame, Slider, Stat } from './kit';

const SIZE = 16;
const grid = (f: (x: number, y: number) => number) =>
    Array.from({ length: SIZE }, (_, i) =>
        Array.from({ length: SIZE }, (_, j) =>
            f((j - 7.5) / 7.5, (i - 7.5) / 7.5)
        )
    );
const PATTERNS = {
    simple: grid((x, y) => (Math.abs(x) < 0.3 || Math.abs(y) < 0.3 ? 1 : 0)),
    heart: grid((x, y) => {
        const [a, b] = [x * 1.25, 0.25 - y * 1.25];
        return (a * a + b * b - 1) ** 3 - a * a * b ** 3 <= 0 ? 1 : 0;
    }),
    ring: grid((x, y) => Math.exp(-((Math.hypot(x, y) - 0.65) ** 2) / 0.03)),
};

const Picture = ({ matrix, title }: { matrix: number[][]; title: string }) => (
    <figure className="min-w-0 flex-1 text-center">
        <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="w-full rounded"
            role="img"
            aria-label={title}
        >
            {matrix.flatMap((row, i) =>
                row.map((value, j) => (
                    <rect
                        key={`${i}-${j}`}
                        x={j}
                        y={i}
                        width="1.02"
                        height="1.02"
                        fill={`color-mix(in srgb, #2563eb ${Math.round(Math.max(0, Math.min(1, value)) * 100)}%, #e5e7eb)`}
                    />
                ))
            )}
        </svg>
        <figcaption className="mt-1 text-sm">{title}</figcaption>
    </figure>
);

const LowRankExplorer = () => {
    const { l } = useLocalized();
    const [pattern, setPattern] = useState<keyof typeof PATTERNS>('heart');
    const [rank, setRank] = useState(1);
    const matrix = PATTERNS[pattern];
    const approximation = useMemo(
        () => lowRankApproximation(matrix, rank),
        [matrix, rank]
    );
    const numbers = 2 * SIZE * rank;

    return (
        <Frame
            title={l('Rebuild a matrix from little', 'לבנות מטריצה ממעט')}
            hint={l(
                'Left: the change we want. Right: the best product B·A of the chosen rank.',
                'תמונה אחת היא השינוי הרצוי, והשנייה היא המכפלה B·A הטובה ביותר בדרגה שנבחרה.'
            )}
        >
            <Choice
                label={l('Pattern', 'תבנית')}
                value={pattern}
                onChange={setPattern}
                options={[
                    { value: 'simple', label: l('Cross', 'צלב') },
                    { value: 'heart', label: l('Heart', 'לב') },
                    { value: 'ring', label: l('Ring', 'טבעת') },
                ]}
            />
            <div className="my-4">
                <Slider
                    label={l('Rank r', 'דרגה r')}
                    value={rank}
                    min={1}
                    max={8}
                    onChange={setRank}
                />
            </div>
            <div className="mx-auto mb-4 flex max-w-md gap-4">
                <Picture matrix={matrix} title={l('Wanted', 'רצוי')} />
                <Picture matrix={approximation} title="B·A" />
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        `Numbers stored, instead of ${SIZE * SIZE}`,
                        `מספרים שנשמרים, במקום ${SIZE * SIZE}`
                    )}
                    value={String(numbers)}
                />
                <Stat
                    label={l('What is still missing', 'מה עוד חסר')}
                    value={percent(relativeError(matrix, approximation))}
                />
            </div>
        </Frame>
    );
};

export default LowRankExplorer;
