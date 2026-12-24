import { useState } from 'react';
import { useLocalized } from '../localized';
import { seededRandom } from '../math';
import { fitPolynomial } from '../polynomial';
import { Frame, Slider, Stat } from './kit';

type Point = [number, number];

const truth = (x: number) => Math.sin(2.6 * x) * 0.8;
const makePoints = (count: number, seed: number, offset: number): Point[] => {
    const random = seededRandom(seed);
    return Array.from({ length: count }, (_, i) => {
        const x = -0.95 + (1.9 * (i + offset)) / (count - 1 + 2 * offset);
        return [x, truth(x) + (random() + random() + random() - 1.5) * 0.45];
    });
};
const TRAINING = makePoints(11, 10, 0);
const NEW_POINTS = makePoints(30, 21, 0.5);
const MAX_DEGREE = 10;

const meanError = (points: Point[], model: (x: number) => number) =>
    points.reduce((sum, [x, y]) => sum + (model(x) - y) ** 2, 0) /
    points.length;

const ERRORS = Array.from({ length: MAX_DEGREE }, (_, i) => {
    const model = fitPolynomial(TRAINING, i + 1);
    return {
        training: meanError(TRAINING, model),
        fresh: meanError(NEW_POINTS, model),
    };
});

const toX = (x: number) => 200 + x * 195;
const toY = (y: number) => 90 - y * 52;
const errorX = (degree: number) => 20 + ((degree - 1) / (MAX_DEGREE - 1)) * 360;
/** Logarithmic height, for errors between 0.001 and 10. */
const errorY = (error: number) =>
    110 - ((Math.log10(Math.min(10, Math.max(0.001, error))) + 3) / 4) * 100;

const OverfitDemo = () => {
    const { l } = useLocalized();
    const [degree, setDegree] = useState(3);
    const model = fitPolynomial(TRAINING, degree);
    const curve = Array.from({ length: 191 }, (_, i) => {
        const x = -0.95 + i / 100;
        return `${toX(x)},${toY(Math.max(-3, Math.min(3, model(x))))}`;
    }).join(' ');
    const errorLine = (key: 'training' | 'fresh') =>
        ERRORS.map((e, i) => `${errorX(i + 1)},${errorY(e[key])}`).join(' ');

    return (
        <Frame
            title={l(
                'More freedom, better model?',
                'יותר חופש, מודל טוב יותר?'
            )}
            hint={l(
                'Blue points were used for fitting. Orange points are new.',
                'הנקודות הכחולות שימשו להתאמה. הכתומות חדשות.'
            )}
        >
            <Slider
                label={l('Degree of the polynomial', 'מעלת הפולינום')}
                value={degree}
                min={1}
                max={MAX_DEGREE}
                onChange={setDegree}
            />
            <svg
                viewBox="0 0 400 180"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Points and fitted curve',
                    'נקודות ועקומה מותאמת'
                )}
            >
                {NEW_POINTS.map(([x, y]) => (
                    <circle
                        key={x}
                        cx={toX(x)}
                        cy={toY(y)}
                        r="3"
                        className="fill-orange-400"
                    />
                ))}
                <polyline
                    points={curve}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-gray-700 dark:stroke-gray-200"
                />
                {TRAINING.map(([x, y]) => (
                    <circle
                        key={x}
                        cx={toX(x)}
                        cy={toY(y)}
                        r="5"
                        className="fill-blue-600"
                    />
                ))}
            </svg>
            <p className="mb-1 text-sm font-semibold">
                {l(
                    'Error for every degree (logarithmic)',
                    'השגיאה לכל מעלה (לוגריתמי)'
                )}
            </p>
            <svg
                viewBox="0 0 400 120"
                className="mb-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Training and new-data error by degree',
                    'שגיאת אימון ושגיאה על נתונים חדשים לפי מעלה'
                )}
            >
                <line
                    x1={errorX(degree)}
                    x2={errorX(degree)}
                    y1="0"
                    y2="120"
                    strokeDasharray="4 3"
                    className="stroke-gray-400"
                />
                <polyline
                    points={errorLine('training')}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-blue-600"
                />
                <polyline
                    points={errorLine('fresh')}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-orange-500"
                />
            </svg>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Error on training points',
                        'שגיאה על נקודות האימון'
                    )}
                    value={ERRORS[degree - 1].training.toFixed(3)}
                />
                <Stat
                    label={l('Error on new points', 'שגיאה על נקודות חדשות')}
                    value={ERRORS[degree - 1].fresh.toFixed(3)}
                />
            </div>
        </Frame>
    );
};

export default OverfitDemo;
