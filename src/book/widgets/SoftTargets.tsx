import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent, softmax } from '../math';
import { Bar, Frame, Slider, Stat } from './kit';

const LOGITS = [6, 5.3, 4.8, 3.7, 1.5, -4];

const SoftTargets = () => {
    const { l } = useLocalized();
    const [temperature, setTemperature] = useState(1);
    const words = [
        l('sofa', 'ספה'),
        l('bed', 'מיטה'),
        l('carpet', 'שטיח'),
        l('roof', 'גג'),
        l('soup', 'מרק'),
        l('democracy', 'דמוקרטיה'),
    ];
    const probabilities = softmax(LOGITS.map((x) => x / temperature));
    const bits = -probabilities.reduce((sum, p) => sum + p * Math.log2(p), 0);

    return (
        <Frame
            title={l('What the teacher reveals', 'מה המורה מגלה')}
            hint={l(
                'The cat sleeps on the … Toy values for a teacher model.',
                'החתול ישן על ה… ערכים לדוגמה של מודל מורה.'
            )}
        >
            <Slider
                label={l('Temperature', 'טמפרטורה')}
                value={temperature}
                min={0.5}
                max={8}
                step={0.5}
                format={(v) => v.toFixed(1)}
                onChange={setTemperature}
            />
            <div className="my-4 grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                    <p className="text-sm font-semibold">
                        {l('The training text says', 'טקסט האימון אומר')}
                    </p>
                    {words.map((word, i) => (
                        <Bar
                            key={word}
                            label={word}
                            fraction={i ? 0 : 1}
                            value={i ? '0%' : '100%'}
                            muted={i > 0}
                        />
                    ))}
                </div>
                <div className="space-y-2">
                    <p className="text-sm font-semibold">
                        {l('The teacher says', 'המורה אומר')}
                    </p>
                    {words.map((word, i) => (
                        <Bar
                            key={word}
                            label={word}
                            fraction={probabilities[i]}
                            value={percent(
                                probabilities[i],
                                probabilities[i] < 0.01 ? 3 : 0
                            )}
                        />
                    ))}
                </div>
            </div>
            <Stat
                label={l(
                    'Spread of the teacher’s answer (entropy)',
                    'הפיזור של תשובת המורה (אנטרופיה)'
                )}
                value={bits.toFixed(2)}
            />
        </Frame>
    );
};

export default SoftTargets;
