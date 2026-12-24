import { useEffect, useMemo, useState } from 'react';
import { countNext, createBigram, trainStep, writeText } from '../bigram';
import { useLocalized } from '../localized';
import { seededRandom } from '../math';
import { Button, Frame, Slider, Stat } from './kit';

const TEXT_EN =
    'the old sailor lived in a small house by the sea. every morning he walked to the beach and looked at the waves. one day he found a bottle in the sand, and in the bottle there was a map. the map showed an island far from the shore. he took his boat and sailed for three days until he saw the island. an old friend was waiting for him there with hot tea and many stories.';
const TEXT_HE =
    'הדייג הזקן גר בבית קטן ליד הים. כל בוקר הוא הלך אל החוף והסתכל על הגלים. יום אחד הוא מצא בקבוק בחול, ובתוך הבקבוק הייתה מפה. המפה הראתה אי רחוק מן החוף. הוא לקח את הסירה שלו והפליג שלושה ימים עד שראה את האי. חבר ישן חיכה לו שם עם תה חם והרבה סיפורים.';
const STEPS_PER_FRAME = 2;
const MAX_STEPS = 400;

const TinyTrainer = () => {
    const { l } = useLocalized();
    const text = l(TEXT_EN, TEXT_HE);
    const start = useMemo(
        () => ({
            text,
            model: createBigram(text, seededRandom(4)),
            losses: [] as number[],
        }),
        [text]
    );
    const [saved, setSaved] = useState(start);
    // After a language change, begin again with the new text.
    const state = saved.text === text ? saved : start;
    const [running, setRunning] = useState(false);
    const [rate, setRate] = useState(20);
    const step = state.losses.length;
    const active = running && step < MAX_STEPS;

    useEffect(() => {
        if (!active) return;
        const timer = setTimeout(() => {
            const counts = countNext(text, state.model.characters);
            let { model } = state;
            const losses = [...state.losses];
            for (let i = 0; i < STEPS_PER_FRAME; i++) {
                const result = trainStep(model, counts, rate);
                model = result.model;
                losses.push(result.loss);
            }
            setSaved({ text, model, losses });
        }, 40);
        return () => clearTimeout(timer);
    }, [active, rate, state, text]);

    const size = state.model.characters.length;
    const uniform = Math.log(size);
    const top = uniform + 0.6;
    const points = state.losses
        .filter((_, i) => i % 2 === 0)
        .map(
            (loss, i) =>
                `${((i * 2) / MAX_STEPS) * 400},${120 - (Math.min(loss, top) / top) * 110}`
        )
        .join(' ');

    return (
        <Frame
            title={l('Train a tiny network', 'אמנו רשת זעירה')}
            hint={l(
                `It has ${size} × ${size} = ${size * size} weights: a score for every pair of characters.`,
                `יש לה ${size * size} משקלים: ציון לכל זוג מתוך ${size} תווים.`
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                <Button
                    primary
                    disabled={step >= MAX_STEPS}
                    onClick={() => setRunning(!running)}
                >
                    {active
                        ? l('Pause', 'השהיה')
                        : l('Start training', 'התחלת אימון')}
                </Button>
                <Button
                    onClick={() => {
                        setRunning(false);
                        setSaved(start);
                    }}
                >
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
            <Slider
                label={l('Learning rate', 'קצב למידה')}
                value={rate}
                min={1}
                max={60}
                onChange={setRate}
            />
            <svg
                viewBox="0 0 400 124"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Loss over the training steps',
                    'ההפסד לאורך צעדי האימון'
                )}
            >
                <polyline
                    points={points}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-blue-500"
                />
            </svg>
            <div className="mb-4 grid grid-cols-3 gap-2">
                <Stat label={l('Step', 'צעד')} value={String(step)} />
                <Stat
                    label={l('Loss', 'הפסד')}
                    value={step ? state.losses[step - 1].toFixed(2) : '–'}
                />
                <Stat
                    label={l('Pure guessing', 'ניחוש אקראי')}
                    value={uniform.toFixed(2)}
                />
            </div>
            <p className="mb-1 text-sm font-semibold">
                {l('What it writes now', 'מה היא כותבת עכשיו')}
            </p>
            <p className="min-h-18 rounded-lg bg-gray-50 p-3 font-mono text-sm break-words dark:bg-gray-900/40">
                {writeText(state.model, 120, seededRandom(11))}
            </p>
        </Frame>
    );
};

export default TinyTrainer;
