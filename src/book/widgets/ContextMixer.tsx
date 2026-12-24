import { useState } from 'react';
import { useLocalized } from '../localized';
import { dot, percent } from '../math';
import { combine, vectorOf } from '../wordVectors';
import { Bar, Choice, Frame, Slider } from './kit';

const WORDS = {
    mouse: {
        targets: ['rabbit', 'computer'],
        contexts: [
            ['cat', 'cheese'],
            ['keyboard', 'screen'],
        ],
    },
    python: {
        targets: ['snake', 'software'],
        contexts: [
            ['snake', 'animal'],
            ['code', 'program'],
        ],
    },
    bank: {
        targets: ['river', 'money'],
        contexts: [
            ['water', 'fishing', 'grass'],
            ['loan', 'account'],
        ],
    },
};
type WordName = keyof typeof WORDS;

const ContextMixer = () => {
    const { l } = useLocalized();
    const [word, setWord] = useState<WordName>('mouse');
    const [contextIndex, setContextIndex] = useState(1);
    const [amount, setAmount] = useState(0.5);
    const { targets, contexts } = WORDS[word];
    const context = contexts[contextIndex];
    const mixed = combine([
        [word, 1 - amount],
        ...context.map((other): [string, number] => [
            other,
            amount / context.length,
        ]),
    ]);

    return (
        <Frame
            title={l(
                'Let the context move the word',
                'תנו להקשר להזיז את המילה'
            )}
            hint={l(
                'Mix context words into an ambiguous word and see what it becomes similar to.',
                'ערבבו מילות הקשר לתוך מילה רב-משמעית וראו למה היא נעשית דומה.'
            )}
        >
            <div className="space-y-3">
                <Choice
                    label={l('Word', 'מילה')}
                    value={word}
                    onChange={setWord}
                    options={(Object.keys(WORDS) as WordName[]).map((name) => ({
                        value: name,
                        label: name,
                    }))}
                />
                <Choice
                    label={l('Context words', 'מילות הקשר')}
                    value={String(contextIndex)}
                    onChange={(value) => setContextIndex(Number(value))}
                    options={contexts.map((option, i) => ({
                        value: String(i),
                        label: option.join(', '),
                    }))}
                />
                <Slider
                    label={l(
                        'Share of context in the mix',
                        'חלקו של ההקשר בתערובת'
                    )}
                    value={amount}
                    min={0}
                    max={0.6}
                    step={0.05}
                    format={(value) => percent(value)}
                    onChange={setAmount}
                />
            </div>
            <p className="mt-4 mb-2 text-sm font-semibold">
                {l(
                    'Similarity of the mixed vector to',
                    'הדמיון של הווקטור המעורבב ל-'
                )}
            </p>
            <div className="space-y-1.5" aria-live="polite">
                {targets.map((target) => {
                    const score = dot(mixed, vectorOf(target));
                    return (
                        <Bar
                            key={target}
                            label={target}
                            fraction={Math.max(0, score)}
                            value={score.toFixed(2)}
                        />
                    );
                })}
            </div>
        </Frame>
    );
};

export default ContextMixer;
