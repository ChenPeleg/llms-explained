import type { ReactNode } from 'react';

/** Half the width of the visible square. */
export const RANGE = 6;

/** A coordinate system with a grid; y points up. */
export const Plane = ({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) => (
    <svg
        viewBox={`${-RANGE} ${-RANGE} ${2 * RANGE} ${2 * RANGE}`}
        className="w-full rounded-lg bg-gray-50 dark:bg-gray-900"
        role="img"
        aria-label={label}
    >
        <g transform="scale(1 -1)">
            {Array.from({ length: 2 * RANGE + 1 }, (_, i) => i - RANGE).map(
                (i) => (
                    <path
                        key={i}
                        d={`M${i} ${-RANGE}V${RANGE}M${-RANGE} ${i}H${RANGE}`}
                        strokeWidth={i === 0 ? 0.05 : 0.02}
                        className={
                            i === 0
                                ? 'stroke-gray-500'
                                : 'stroke-gray-300 dark:stroke-gray-700'
                        }
                    />
                )
            )}
            {children}
        </g>
    </svg>
);

const COLORS = {
    blue: 'fill-blue-600 stroke-blue-600 dark:fill-blue-400 dark:stroke-blue-400',
    amber: 'fill-amber-500 stroke-amber-500',
    green: 'fill-green-600 stroke-green-600 dark:fill-green-400 dark:stroke-green-400',
};

export const Arrow = ({
    from = [0, 0],
    to,
    color,
    thick,
}: {
    from?: number[];
    to: number[];
    color: keyof typeof COLORS;
    thick?: boolean;
}) => {
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    const length = Math.hypot(dx, dy);
    if (length < 0.05) return null;
    const head = Math.min(0.45, length / 2);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return (
        <g
            transform={`translate(${from[0]} ${from[1]}) rotate(${angle})`}
            className={COLORS[color]}
        >
            <line x2={length - head} strokeWidth={thick ? 0.16 : 0.1} />
            <path
                d={`M${length} 0L${length - head} ${head / 2}V${-head / 2}Z`}
                strokeWidth="0"
            />
        </g>
    );
};
