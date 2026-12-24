import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Choice, Frame, Stat } from './kit';

const QUERY_HEADS = 8;
const COLORS = [
    '#3b82f6',
    '#f59e0b',
    '#10b981',
    '#ec4899',
    '#8b5cf6',
    '#ef4444',
    '#14b8a6',
    '#84cc16',
];

const KvSharing = () => {
    const { l } = useLocalized();
    const [kvHeads, setKvHeads] = useState(8);
    const groupSize = QUERY_HEADS / kvHeads;
    const queryX = (i: number) => 25 + i * 50;
    const kvX = (i: number) => queryX(i * groupSize + (groupSize - 1) / 2);

    return (
        <Frame
            title={l('Who shares keys and values?', 'מי חולק מפתחות וערכים?')}
            hint={l(
                'Eight query heads (top) read from fewer and fewer key-value heads (bottom).',
                'שמונה ראשי שאילתה (למעלה) קוראים מפחות ופחות ראשי KV (למטה).'
            )}
        >
            <Choice
                label={l('Key-value heads', 'ראשי KV')}
                value={kvHeads}
                onChange={setKvHeads}
                options={[8, 4, 2, 1].map((count) => ({
                    value: count,
                    label: `${count} KV${count === 8 ? l(' (standard)', ' (רגיל)') : count === 1 ? ' (MQA)' : ' (GQA)'}`,
                }))}
            />
            <svg
                viewBox="0 0 400 130"
                className="my-4 w-full max-w-xl"
                role="img"
                aria-label={l(
                    `${QUERY_HEADS} query heads share ${kvHeads} key-value heads`,
                    `${QUERY_HEADS} ראשי שאילתה חולקים ${kvHeads} ראשי KV`
                )}
            >
                {Array.from({ length: QUERY_HEADS }, (_, i) => {
                    const group = Math.floor(i / groupSize);
                    return (
                        <g key={i}>
                            <line
                                x1={queryX(i)}
                                y1="38"
                                x2={kvX(group)}
                                y2="92"
                                stroke={COLORS[group]}
                                strokeWidth="2"
                            />
                            <circle
                                cx={queryX(i)}
                                cy="24"
                                r="15"
                                fill={COLORS[group]}
                            />
                            <text
                                x={queryX(i)}
                                y="28"
                                textAnchor="middle"
                                className="fill-white text-xs"
                            >
                                Q{i + 1}
                            </text>
                        </g>
                    );
                })}
                {Array.from({ length: kvHeads }, (_, i) => (
                    <g key={i}>
                        <rect
                            x={kvX(i) - 19}
                            y="92"
                            width="38"
                            height="26"
                            rx="5"
                            fill={COLORS[i]}
                        />
                        <text
                            x={kvX(i)}
                            y="109"
                            textAnchor="middle"
                            className="fill-white text-xs"
                        >
                            KV{i + 1}
                        </text>
                    </g>
                ))}
            </svg>
            <Stat
                label={l(
                    'Cache size compared with standard',
                    'גודל המטמון לעומת הרגיל'
                )}
                value={percent(kvHeads / QUERY_HEADS, 1)}
            />
        </Frame>
    );
};

export default KvSharing;
