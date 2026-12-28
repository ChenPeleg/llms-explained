import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { matches, pullAndPush, startPairs } from '../multimodal';
import { Button, Frame } from './kit';

const IMAGES = ['🐕', '🚲', '🍕', '🌻'];
const START = startPairs(IMAGES.length, 2);

const ClipMatching = () => {
    const { l } = useLocalized();
    const [pairs, setPairs] = useState(START);
    const [steps, setSteps] = useState(0);
    const texts = [
        l('a dog', 'כלב'),
        l('a bicycle', 'אופניים'),
        l('a pizza', 'פיצה'),
        l('a flower', 'פרח'),
    ];
    const table = matches(pairs);
    const right = table.filter(
        (row, i) => row.indexOf(Math.max(...row)) === i
    ).length;

    const train = (count: number) => {
        let next = pairs;
        for (let i = 0; i < count; i++) next = pullAndPush(next, 0.1);
        setPairs(next);
        setSteps(steps + count);
    };

    return (
        <Frame
            title={l('Bring the pairs together', 'לקרב את הזוגות')}
            hint={l(
                'A tiny model with 3 numbers per vector. Each row shows which text the image chooses.',
                'מודל זעיר עם 3 מספרים בכל וקטור. כל שורה מראה באיזה טקסט התמונה בוחרת.'
            )}
        >
            <table className="w-full table-fixed text-center text-sm">
                <thead>
                    <tr>
                        <th aria-label={l('Image', 'תמונה')} />
                        {texts.map((text) => (
                            <th key={text} className="p-1 font-medium">
                                {text}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody aria-live="polite">
                    {table.map((row, i) => (
                        <tr key={IMAGES[i]}>
                            <th className="text-3xl">
                                <span role="img" aria-label={texts[i]}>
                                    {IMAGES[i]}
                                </span>
                            </th>
                            {row.map((value, j) => (
                                <td
                                    key={texts[j]}
                                    className={`p-3 font-mono ${i === j ? 'outline-2 -outline-offset-2 outline-pink-600' : ''}`}
                                    style={{
                                        backgroundColor: `rgb(59 130 246 / ${value * 0.6})`,
                                    }}
                                >
                                    {percent(value)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="my-4 flex flex-wrap gap-2">
                <Button primary onClick={() => train(1)}>
                    {l('One step', 'צעד אחד')}
                </Button>
                <Button onClick={() => train(10)}>
                    {l('Ten steps', 'עשרה צעדים')}
                </Button>
                <Button
                    onClick={() => {
                        setPairs(START);
                        setSteps(0);
                    }}
                >
                    {l('Start again', 'מההתחלה')}
                </Button>
            </div>
            <p className="text-sm" aria-live="polite">
                {l(
                    `After ${steps} steps, ${right} of 4 images choose the right text.`,
                    `אחרי ${steps} צעדים, ${right} מתוך 4 תמונות בוחרות בטקסט הנכון.`
                )}
            </p>
        </Frame>
    );
};

export default ClipMatching;
