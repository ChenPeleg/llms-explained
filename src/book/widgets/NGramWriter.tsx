import { useState } from 'react';
import { generateNGram, tokenize, trainNGram } from '../classicNlp';
import { useLocalized } from '../localized';
import { percent, seededRandom } from '../math';
import { Button, Choice, Frame, Stat } from './kit';

const STORY_EN = `the old sailor lived in a small house by the sea . every morning the old sailor walked to the beach and looked at the sea . the sea was quiet and the sky was blue . one morning the sailor found a small bottle on the beach . in the bottle there was a map . the map showed a small island in the middle of the sea . the sailor took the map and walked to the old boat . the boat was small but the sailor was not afraid . the sea was not quiet and the sky was dark . after three days the sailor found the island . on the island there was a small house , and in the house lived an old friend .`;
const STORY_HE = `הדייג הזקן גר בבית קטן ליד הים . כל בוקר הדייג הזקן הלך אל החוף והסתכל על הים . הים היה שקט והשמיים היו כחולים . בוקר אחד הדייג מצא בקבוק קטן על החוף . בתוך הבקבוק הייתה מפה . המפה הראתה אי קטן באמצע הים . הדייג לקח את המפה והלך אל הסירה הישנה . הסירה הייתה קטנה אבל הדייג לא פחד . הים לא היה שקט והשמיים היו כהים . אחרי שלושה ימים הדייג מצא את האי . על האי היה בית קטן , ובתוך הבית גר חבר ישן .`;

const NGramWriter = () => {
    const { l } = useLocalized();
    const [n, setN] = useState('2');
    const [seed, setSeed] = useState(1);
    const tokens = tokenize(l(STORY_EN, STORY_HE));
    const followers = [...trainNGram(tokens, Number(n)).values()];
    const certain = followers.filter((next) => next.size === 1).length;
    const text = generateNGram(tokens, Number(n), 40, seededRandom(seed))
        .join(' ')
        .replace(/ ([.,])/g, '$1');

    return (
        <Frame
            title={l('A language model from counting', 'מודל שפה מספירה')}
            hint={l(
                'Trained on one tiny story, right here. Every press writes a new text.',
                'אומן על סיפור זעיר אחד, ממש כאן. כל לחיצה כותבת טקסט חדש.'
            )}
        >
            <Choice
                label="n"
                value={n}
                onChange={setN}
                options={['1', '2', '3', '4'].map((value) => ({
                    value,
                    label: `n = ${value}`,
                }))}
            />
            <p
                aria-live="polite"
                className="my-4 rounded-lg bg-gray-50 p-4 leading-relaxed dark:bg-gray-900/40"
            >
                {text}
            </p>
            <Button primary onClick={() => setSeed(seed + 1)}>
                {l('Write again', 'כתיבה מחדש')}
            </Button>
            <div className="mt-4 grid grid-cols-2 gap-2">
                <Stat
                    label={l('Different contexts seen', 'הקשרים שונים שנראו')}
                    value={String(followers.length)}
                />
                <Stat
                    label={l(
                        'With only one possible next word',
                        'עם מילה הבאה אפשרית אחת'
                    )}
                    value={percent(certain / followers.length)}
                />
            </div>
            <details className="mt-4 text-sm">
                <summary className="cursor-pointer font-medium">
                    {l('Show the training story', 'הצגת סיפור האימון')}
                </summary>
                <p className="mt-2 leading-relaxed">
                    {tokens.join(' ').replace(/ ([.,])/g, '$1')}
                </p>
            </details>
        </Frame>
    );
};

export default NGramWriter;
