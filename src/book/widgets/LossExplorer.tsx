import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Frame, Slider, Stat } from './kit';

const MAX_LOSS = 7;
const toX = (p: number) => 30 + p * 350;
const toY = (loss: number) => 10 + (1 - loss / MAX_LOSS) * 130;

const LossExplorer = () => {
    const { l } = useLocalized();
    const [exponent, setExponent] = useState(-0.7);
    const probability = 10 ** exponent;
    const loss = -Math.log(probability) || 0;
    const curve = Array.from({ length: 200 }, (_, i) => {
        const p = Math.exp((-MAX_LOSS * (199 - i)) / 199);
        return `${toX(p)},${toY(-Math.log(p))}`;
    }).join(' ');

    return (
        <Frame
            title={l('How surprised is the model?', 'כמה המודל מופתע?')}
            hint={l(
                'Set the probability that the model gave to the token that really came next.',
                'קבעו את ההסתברות שהמודל נתן לטוקן שבאמת בא אחר כך.'
            )}
        >
            <Slider
                label={l(
                    'Probability of the right token',
                    'הסתברות הטוקן הנכון'
                )}
                value={exponent}
                min={-3}
                max={0}
                step={0.05}
                format={() => percent(probability, probability < 0.1 ? 1 : 0)}
                onChange={setExponent}
            />
            <svg
                viewBox="0 0 400 160"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Loss as a function of probability',
                    'ההפסד כפונקציה של ההסתברות'
                )}
            >
                <line
                    x1="30"
                    x2="380"
                    y1="140"
                    y2="140"
                    className="stroke-gray-400"
                />
                <polyline
                    points={curve}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-blue-500"
                />
                <circle
                    cx={toX(probability)}
                    cy={toY(loss)}
                    r="6"
                    className="fill-red-500"
                />
                <text x="30" y="155" className="fill-current text-[10px]">
                    0%
                </text>
                <text
                    x="380"
                    y="155"
                    textAnchor="end"
                    className="fill-current text-[10px]"
                >
                    100%
                </text>
            </svg>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat label={l('Loss', 'הפסד')} value={loss.toFixed(2)} />
                <Stat
                    label={l(
                        'Perplexity: as unsure as among this many options',
                        'Perplexity: כמו התלבטות בין כל כך הרבה אפשרויות'
                    )}
                    value={(1 / probability).toFixed(1)}
                />
            </div>
        </Frame>
    );
};

export default LossExplorer;
