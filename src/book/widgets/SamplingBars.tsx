import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, sampleIndex } from '../math';
import { Bar, Button, Frame, Stat } from './kit';

const PROBABILITIES = [0.45, 0.25, 0.15, 0.1, 0.05];

const SamplingBars = () => {
    const { l } = useLocalized();
    const [counts, setCounts] = useState([0, 0, 0, 0, 0]);
    const words = l(
        'mat|floor|sofa|roof|moon',
        'השטיח|הרצפה|הספה|הגג|הירח'
    ).split('|');
    const total = counts.reduce((a, b) => a + b, 0);
    const largest = total
        ? Math.max(
              ...counts.map((c, i) => Math.abs(c / total - PROBABILITIES[i]))
          )
        : 0;
    const draw = (times: number) => {
        const next = [...counts];
        for (let i = 0; i < times; i++) {
            next[sampleIndex(PROBABILITIES, Math.random())]++;
        }
        setCounts(next);
    };

    return (
        <Frame
            title={l('"The cat sat on the …"', '"החתול ישב על …"')}
            hint={l(
                'In brackets: the true probability (toy numbers). The bars show how often each word was really drawn.',
                'בסוגריים: ההסתברות האמיתית (מספרים לדוגמה). העמודות מראות באיזו תדירות כל מילה באמת הוגרלה.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                <Button primary onClick={() => draw(1)}>
                    {l('1 draw', 'הגרלה אחת')}
                </Button>
                <Button onClick={() => draw(10)}>
                    {l('10 draws', '10 הגרלות')}
                </Button>
                <Button onClick={() => draw(1000)}>
                    {l('1,000 draws', '1,000 הגרלות')}
                </Button>
                <Button onClick={() => setCounts([0, 0, 0, 0, 0])}>
                    {l('Clear', 'ניקוי')}
                </Button>
            </div>
            <div className="mb-4 space-y-2">
                {words.map((word, i) => (
                    <Bar
                        key={word}
                        label={`${word} (${percent(PROBABILITIES[i])})`}
                        fraction={total ? counts[i] / total : 0}
                        value={total ? percent(counts[i] / total, 1) : '–'}
                    />
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Draws', 'הגרלות')}
                    value={total.toLocaleString('en')}
                />
                <Stat
                    label={l('Largest deviation', 'הסטייה הגדולה ביותר')}
                    value={total ? percent(largest, 1) : '–'}
                />
            </div>
        </Frame>
    );
};

export default SamplingBars;
