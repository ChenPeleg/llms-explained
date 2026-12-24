import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
/** The tanh approximation of GELU that GPT-2 uses. */
const gelu = (x: number) =>
    0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3)));

const FUNCTIONS = {
    ReLU: (x: number) => Math.max(0, x),
    GELU: gelu,
    SiLU: (x: number) => x * sigmoid(x),
};
type Name = keyof typeof FUNCTIONS;

const toX = (x: number) => 150 + x * 35;
const toY = (y: number) => 130 - y * 30;

const ActivationExplorer = () => {
    const { l } = useLocalized();
    const [name, setName] = useState<Name>('GELU');
    const [input, setInput] = useState(-1);
    const f = FUNCTIONS[name];
    const curve = Array.from({ length: 161 }, (_, i) => {
        const x = -4 + i / 20;
        return `${toX(x)},${toY(f(x))}`;
    }).join(' ');

    return (
        <Frame
            title={l('Activation functions', 'פונקציות הפעלה')}
            hint={l(
                'Look closely at small negative inputs: that is where they differ.',
                'הסתכלו היטב על קלטים שליליים קטנים: שם נמצא ההבדל.'
            )}
        >
            <Choice
                label={l('Function', 'פונקציה')}
                value={name}
                onChange={setName}
                options={(Object.keys(FUNCTIONS) as Name[]).map((key) => ({
                    value: key,
                    label: key,
                }))}
            />
            <div className="mt-4 grid items-center gap-5 sm:grid-cols-2">
                <svg
                    viewBox="0 0 300 160"
                    className="w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                    role="img"
                    aria-label={`${name}(${input}) = ${f(input).toFixed(3)}`}
                >
                    <line
                        x1="0"
                        x2="300"
                        y1={toY(0)}
                        y2={toY(0)}
                        className="stroke-gray-400"
                    />
                    <line
                        x1={toX(0)}
                        x2={toX(0)}
                        y1="0"
                        y2="160"
                        className="stroke-gray-400"
                    />
                    <polyline
                        points={curve}
                        fill="none"
                        strokeWidth="3"
                        className="stroke-blue-500"
                    />
                    <circle
                        cx={toX(input)}
                        cy={toY(f(input))}
                        r="6"
                        className="fill-red-500"
                    />
                </svg>
                <div className="space-y-3">
                    <Slider
                        label={l('Input', 'קלט')}
                        value={input}
                        min={-4}
                        max={4}
                        step={0.1}
                        format={(value) => value.toFixed(1)}
                        onChange={setInput}
                    />
                    <Stat
                        label={l('Output', 'פלט')}
                        value={f(input).toFixed(3)}
                    />
                </div>
            </div>
        </Frame>
    );
};

export default ActivationExplorer;
