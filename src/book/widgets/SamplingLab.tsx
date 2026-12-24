import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { applySampling } from '../sampling';
import { Bar, Choice, Frame, Slider, Stat } from './kit';

/** Toy scores for twelve tokens in two situations. */
const SCORES = {
    sure: [8, 3.5, 2.6, 2.2, 1.9, 1.6, 1.4, 1.1, 0.9, 0.6, 0.3, 0],
    open: [3, 2.8, 2.7, 2.4, 2.3, 2.1, 1.9, 1.6, 1.2, 0.4, -0.3, -0.8],
};

const SamplingLab = () => {
    const { l } = useLocalized();
    const [situation, setSituation] = useState<'sure' | 'open'>('open');
    const [temperature, setTemperature] = useState(1);
    const [topK, setTopK] = useState(12);
    const [topP, setTopP] = useState(0.9);
    const [minP, setMinP] = useState(0);
    const tokens = (
        situation === 'sure'
            ? l(
                  'Japan|China|Asia|the|Korea|a|Tokyo|this|our|all|my|soup',
                  'יפן|סין|אסיה|המדינה|קוריאה|האיים|טוקיו|הארץ|מחוז|כל|העולם|מרק'
              )
            : l(
                  'pizza|pasta|sushi|bread|rice|soup|cheese|salad|chocolate|water|a|blue',
                  'פיצה|פסטה|סושי|לחם|אורז|מרק|גבינה|סלט|שוקולד|מים|של|כחול'
              )
    ).split('|');
    const all = applySampling(SCORES[situation], {
        temperature,
        topK: Infinity,
        topP: 1,
        minP: 0,
    });
    const kept = applySampling(SCORES[situation], {
        temperature,
        topK,
        topP,
        minP,
    });

    return (
        <Frame
            title={l('Cut off the tail', 'חתכו את הזנב')}
            hint={l(
                'Twelve toy tokens. Grey ones were removed; the others share 100% again.',
                'שנים עשר טוקנים לדוגמה. האפורים הוסרו, והשאר מתחלקים שוב ב-100%.'
            )}
        >
            <Choice
                label={l('Beginning of the sentence', 'תחילת המשפט')}
                value={situation}
                onChange={setSituation}
                options={[
                    {
                        value: 'open',
                        label: l(
                            'My favourite food is …',
                            'המאכל האהוב עליי הוא …'
                        ),
                    },
                    {
                        value: 'sure',
                        label: l(
                            'Tokyo is the capital of …',
                            'טוקיו היא הבירה של …'
                        ),
                    },
                ]}
            />
            <div className="my-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Temperature', 'טמפרטורה')}
                    value={temperature}
                    min={0.2}
                    max={2.5}
                    step={0.1}
                    format={(value) => value.toFixed(1)}
                    onChange={setTemperature}
                />
                <Slider
                    label="Top-k"
                    value={topK}
                    min={1}
                    max={12}
                    onChange={setTopK}
                />
                <Slider
                    label="Top-p"
                    value={topP}
                    min={0.05}
                    max={1}
                    step={0.05}
                    format={(value) => value.toFixed(2)}
                    onChange={setTopP}
                />
                <Slider
                    label="Min-p"
                    value={minP}
                    min={0}
                    max={0.5}
                    step={0.01}
                    format={(value) => value.toFixed(2)}
                    onChange={setMinP}
                />
            </div>
            <div className="space-y-1.5">
                {tokens.map((token, i) => (
                    <Bar
                        key={token}
                        label={token}
                        fraction={kept[i] || all[i]}
                        value={percent(kept[i], 1)}
                        muted={kept[i] === 0}
                    />
                ))}
            </div>
            <div className="mt-4" aria-live="polite">
                <Stat
                    label={l('Tokens that remain', 'טוקנים שנשארו')}
                    value={String(kept.filter(Boolean).length)}
                />
            </div>
        </Frame>
    );
};

export default SamplingLab;
