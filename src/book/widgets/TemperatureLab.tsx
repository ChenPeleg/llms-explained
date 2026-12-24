import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, sampleIndex, seededRandom, softmax } from '../math';
import { Bar, Button, Frame, Slider } from './kit';

const TemperatureLab = () => {
    const { l } = useLocalized();
    const [temperature, setTemperature] = useState(1);
    const [seed, setSeed] = useState(1);
    const tokens: [string, number][] = [
        [l('sunny', 'שמשי'), 3],
        [l('rainy', 'גשום'), 2.2],
        [l('cold', 'קר'), 1.8],
        [l('lovely', 'נעים'), 1.2],
        [l('strange', 'מוזר'), 0.2],
        [l('purple', 'סגול'), -1.5],
    ];
    const probabilities = softmax(
        tokens.map(([, score]) => score / temperature)
    );
    const random = seededRandom(seed);
    const draws = Array.from(
        { length: 12 },
        () => tokens[sampleIndex(probabilities, random())][0]
    );

    return (
        <Frame
            title={l('"The weather today is …"', '"מזג האוויר היום …"')}
            hint={l(
                'Toy scores. Move the temperature and watch the distribution and the draws.',
                'ציונים לדוגמה. הזיזו את הטמפרטורה ועקבו אחרי ההתפלגות וההגרלות.'
            )}
        >
            <Slider
                label={l('Temperature', 'טמפרטורה')}
                value={temperature}
                min={0.1}
                max={3}
                step={0.1}
                format={(value) => value.toFixed(1)}
                onChange={setTemperature}
            />
            <div className="my-4 space-y-2">
                {tokens.map(([token, score], i) => (
                    <Bar
                        key={token}
                        label={`${token} (${l('score', 'ציון')} \u200e${score}\u200e)`}
                        fraction={probabilities[i]}
                        value={percent(probabilities[i], 1)}
                    />
                ))}
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l('Twelve draws', 'שתים עשרה הגרלות')}
            </p>
            <p className="mb-3 flex flex-wrap gap-1.5 text-sm">
                {draws.map((token, i) => (
                    <span
                        key={i}
                        className="rounded bg-gray-100 px-2 py-0.5 dark:bg-gray-700"
                    >
                        {token}
                    </span>
                ))}
            </p>
            <Button onClick={() => setSeed(seed + 1)}>
                {l('Draw again', 'הגרלה חדשה')}
            </Button>
        </Frame>
    );
};

export default TemperatureLab;
