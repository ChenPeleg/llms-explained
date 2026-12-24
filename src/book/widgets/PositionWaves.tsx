import { useState } from 'react';
import { useLocalized } from '../localized';
import { dot } from '../math';
import { Frame, Slider, Stat } from './kit';

const DIMENSIONS = 32;
const POSITIONS = 40;

const encode = (position: number) =>
    Array.from({ length: DIMENSIONS }, (_, i) => {
        const angle = position / 10000 ** ((i - (i % 2)) / DIMENSIONS);
        return i % 2 ? Math.cos(angle) : Math.sin(angle);
    });
const TABLE = Array.from({ length: POSITIONS }, (_, i) => encode(i));

const PositionWaves = () => {
    const { l } = useLocalized();
    const [first, setFirst] = useState(8);
    const [second, setSecond] = useState(11);
    // Every sine/cosine pair has length 1, so the squared length is d / 2.
    const similarity = dot(TABLE[first], TABLE[second]) / (DIMENSIONS / 2);

    return (
        <Frame
            title={l(
                'The fingerprint of each position',
                'טביעת האצבע של כל מיקום'
            )}
            hint={l(
                `Positions run from top to bottom, ${DIMENSIONS} dimensions from left to right. Blue is positive, orange negative.`,
                `המיקומים יורדים מלמעלה למטה, ו-${DIMENSIONS} הממדים נעים משמאל לימין. כחול חיובי, כתום שלילי.`
            )}
        >
            <svg
                viewBox={`0 0 ${DIMENSIONS * 10} ${POSITIONS * 5}`}
                className="w-full rounded-lg"
                role="img"
                aria-label={l('Heat map of sine waves', 'מפת חום של גלי סינוס')}
            >
                {TABLE.map((row, position) =>
                    row.map((value, i) => (
                        <rect
                            key={`${position}-${i}`}
                            x={i * 10}
                            y={position * 5}
                            width="10.2"
                            height="5.2"
                            fill={value < 0 ? '#f97316' : '#2563eb'}
                            opacity={Math.abs(value)}
                        />
                    ))
                )}
                {[first, second].map((position, i) => (
                    <rect
                        key={i}
                        x="0.5"
                        y={position * 5}
                        width={DIMENSIONS * 10 - 1}
                        height="5"
                        fill="none"
                        strokeWidth="1.5"
                        className="stroke-gray-900 dark:stroke-white"
                    />
                ))}
            </svg>
            <div className="my-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('First position', 'מיקום ראשון')}
                    value={first}
                    min={0}
                    max={POSITIONS - 1}
                    onChange={setFirst}
                />
                <Slider
                    label={l('Second position', 'מיקום שני')}
                    value={second}
                    min={0}
                    max={POSITIONS - 1}
                    onChange={setSecond}
                />
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Distance', 'מרחק')}
                    value={String(Math.abs(first - second))}
                />
                <Stat
                    label={l('Similarity (cosine)', 'דמיון (קוסינוס)')}
                    value={similarity.toFixed(3)}
                />
            </div>
        </Frame>
    );
};

export default PositionWaves;
