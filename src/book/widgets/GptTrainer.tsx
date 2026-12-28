import { useEffect, useRef, useState } from 'react';
import { useLocalized } from '../localized';
import { seededRandom } from '../math';
import { STORY } from '../stories';
import {
    createGpt,
    encode,
    parameterCount,
    trainGpt,
    writeGpt,
    type TinyGpt,
} from '../tinyGpt';
import { Button, Frame, Slider, Stat } from './kit';

const SETTINGS = { context: 16, width: 16, heads: 2, layers: 1 };
const MAX_STEPS = 800;
const WRITTEN = 90;

interface Run {
    text: string;
    model: TinyGpt;
    random: () => number;
}

const newRun = (text: string): Run => {
    const random = seededRandom(5);
    return { text, random, model: createGpt(text, SETTINGS, random) };
};

const sample = ({ model, text }: Run, temperature: number, seed: number) =>
    writeGpt(model, text.slice(0, 4), WRITTEN, temperature, seededRandom(seed));

const GptTrainer = () => {
    const { l, pick } = useLocalized();
    const text = pick(STORY);
    const [run, setRun] = useState(() => newRun(text));
    const [losses, setLosses] = useState<number[]>([]);
    const [running, setRunning] = useState(false);
    const [temperature, setTemperature] = useState(0.7);
    const [written, setWritten] = useState(() => sample(run, 0.7, 1));
    const seed = useRef(1);

    const restart = () => {
        const fresh = newRun(text);
        setRun(fresh);
        setLosses([]);
        setRunning(false);
        setWritten(sample(fresh, temperature, 1));
    };
    // The story has changed with the language: begin again.
    if (run.text !== text) restart();

    const step = losses.length;
    const active = running && step < MAX_STEPS;
    useEffect(() => {
        if (!active) return;
        const timer = setTimeout(() => {
            const ids = encode(run.model, run.text);
            const added: number[] = [];
            const start = performance.now();
            // As many steps as fit, so that slow phones stay responsive.
            do {
                added.push(trainGpt(run.model, ids, 4, 0.01, run.random));
            } while (performance.now() - start < 25 && added.length < 10);
            setLosses([...losses, ...added].slice(0, MAX_STEPS));
            if (Math.floor(step / 40) < Math.floor((step + added.length) / 40))
                setWritten(sample(run, temperature, 1));
        }, 10);
        return () => clearTimeout(timer);
    }, [active, losses, run, step, temperature]);

    const recent = losses.slice(-20);
    const loss = recent.reduce((a, b) => a + b, 0) / recent.length;
    const uniform = Math.log(run.model.characters.length);
    const points = losses
        .map((value, i) =>
            i % 8
                ? ''
                : `${(i / MAX_STEPS) * 400},${115 - (value / (uniform + 0.4)) * 105}`
        )
        .join(' ');

    return (
        <Frame
            title={l('A real GPT, trained here', 'GPT אמיתי שמתאמן כאן')}
            hint={l(
                'This is not a recording. Press the button, and your browser trains a small Transformer on a short story.',
                'זו לא הקלטה. לחצו על הכפתור, והדפדפן שלכם יאמן טרנספורמר קטן על סיפור קצר.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                <Button
                    primary
                    disabled={step >= MAX_STEPS}
                    onClick={() => setRunning(!running)}
                >
                    {active ? l('Pause', 'השהיה') : l('Train', 'לאמן')}
                </Button>
                <Button onClick={restart}>
                    {l('Start again', 'להתחיל מחדש')}
                </Button>
            </div>
            <div className="mb-4 grid grid-cols-3 gap-3">
                <Stat
                    label={l('Parameters', 'פרמטרים')}
                    value={parameterCount(run.model).toLocaleString('en')}
                />
                <Stat
                    label={l('Step', 'צעד')}
                    value={`${step} / ${MAX_STEPS}`}
                />
                <Stat
                    label={l('Loss', 'הפסד')}
                    value={(step ? loss : uniform).toFixed(2)}
                />
            </div>
            <svg
                viewBox="0 0 400 120"
                className="mb-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900/40"
                role="img"
                aria-label={l(
                    'Loss during training, falling from left to right',
                    'ההפסד במהלך האימון, יורד משמאל לימין'
                )}
            >
                <polyline
                    points={points}
                    fill="none"
                    strokeWidth="2"
                    className="stroke-blue-500"
                />
            </svg>
            <p className="mb-1 text-sm font-medium">
                {l('What the model writes now', 'מה המודל כותב עכשיו')}
            </p>
            <p
                className="mb-4 min-h-20 rounded-lg bg-gray-50 p-3 font-mono text-sm break-words dark:bg-gray-900/40"
                data-testid="written"
            >
                <strong>{text.slice(0, 4)}</strong>
                {written}
            </p>
            <Slider
                label={l('Temperature', 'טמפרטורה')}
                min={0.1}
                max={1.5}
                step={0.1}
                value={temperature}
                format={(value) => value.toFixed(1)}
                onChange={(value) => {
                    setTemperature(value);
                    setWritten(sample(run, value, seed.current));
                }}
            />
            <div className="mt-3">
                <Button
                    onClick={() =>
                        setWritten(sample(run, temperature, ++seed.current))
                    }
                >
                    {l('Write something else', 'לכתוב משהו אחר')}
                </Button>
            </div>
        </Frame>
    );
};

export default GptTrainer;
