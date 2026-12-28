import { useState } from 'react';
import { useLocalized } from '../localized';
import { imageTokens } from '../multimodal';
import { Choice, Frame, Slider, Stat } from './kit';

const SIDE = 224;

const Scene = () => (
    <>
        <rect width={SIDE} height={SIDE} fill="#93c5fd" />
        <circle cx="176" cy="44" r="24" fill="#fde047" />
        <ellipse cx="62" cy="42" rx="34" ry="14" fill="#fff" />
        <rect y="160" width={SIDE} height="64" fill="#4ade80" />
        <rect x="56" y="100" width="92" height="80" fill="#f59e0b" />
        <path d="M44 100 L102 52 L160 100 Z" fill="#b91c1c" />
        <rect x="90" y="136" width="26" height="44" fill="#78350f" />
        <rect x="66" y="114" width="18" height="18" fill="#e0f2fe" />
        <rect x="122" y="114" width="18" height="18" fill="#e0f2fe" />
        <rect x="184" y="136" width="8" height="42" fill="#78350f" />
        <circle cx="188" cy="122" r="22" fill="#15803d" />
    </>
);

const PatchGrid = () => {
    const { l } = useLocalized();
    const [patch, setPatch] = useState(32);
    const [chosen, setChosen] = useState(18);
    const perSide = SIDE / patch;
    const count = imageTokens(SIDE, SIDE, patch);
    const current = Math.min(chosen, count);
    const x = ((current - 1) % perSide) * patch;
    const y = Math.floor((current - 1) / perSide) * patch;
    const lines = Array.from(
        { length: perSide - 1 },
        (_, i) => (i + 1) * patch
    );

    return (
        <Frame
            title={l('Cut a picture into tokens', 'לחתוך תמונה לטוקנים')}
            hint={l(
                'The picture is 224 pixels wide and high.',
                'רוחב התמונה וגובהה 224 פיקסלים.'
            )}
        >
            <p className="mb-1 text-sm font-medium">
                {l('Width of a patch in pixels', 'רוחב של ריבוע בפיקסלים')}
            </p>
            <Choice
                label={l('Patch size', 'גודל הריבוע')}
                value={patch}
                onChange={setPatch}
                options={[56, 32, 28, 16, 14].map((value) => ({
                    value,
                    label: String(value),
                }))}
            />
            <div className="my-5 grid gap-5 sm:grid-cols-2">
                <svg
                    viewBox={`0 0 ${SIDE} ${SIDE}`}
                    className="w-full rounded"
                    role="img"
                    aria-label={l(
                        'A house with a tree and the sun, covered by a grid',
                        'בית עם עץ ושמש, ומעליהם רשת'
                    )}
                >
                    <Scene />
                    {lines.map((at) => (
                        <path
                            key={at}
                            d={`M${at} 0V${SIDE}M0 ${at}H${SIDE}`}
                            stroke="#1f2937"
                            strokeWidth="0.7"
                        />
                    ))}
                    <rect
                        x={x}
                        y={y}
                        width={patch}
                        height={patch}
                        fill="none"
                        stroke="#db2777"
                        strokeWidth="3"
                    />
                </svg>
                <div>
                    <Slider
                        label={l(
                            'Look at patch number',
                            'להסתכל על ריבוע מספר'
                        )}
                        value={current}
                        min={1}
                        max={count}
                        onChange={setChosen}
                    />
                    <svg
                        viewBox={`${x} ${y} ${patch} ${patch}`}
                        className="mx-auto mt-3 w-32 rounded border-4 border-pink-600"
                        role="img"
                        aria-label={l('The chosen patch', 'הריבוע שנבחר')}
                    >
                        <Scene />
                    </svg>
                    <p className="mt-2 text-center text-sm">
                        {l(
                            'This is all that one token knows at first.',
                            'זה כל מה שטוקן אחד יודע בהתחלה.'
                        )}
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3" aria-live="polite">
                <Stat label={l('Tokens', 'טוקנים')} value={String(count)} />
                <Stat
                    label={l('Numbers per patch', 'מספרים בכל ריבוע')}
                    value={(patch * patch * 3).toLocaleString('en')}
                />
            </div>
        </Frame>
    );
};

export default PatchGrid;
