import { useState } from 'react';
import { gptParameters } from '../gptParameters';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame, Stat } from './kit';

const VOCABULARY = 65;

const GptBlueprint = () => {
    const { l } = useLocalized();
    const [width, setWidth] = useState(128);
    const [layers, setLayers] = useState(4);
    const [context, setContext] = useState(64);
    const [heads, setHeads] = useState(4);
    const counts = gptParameters({
        vocabulary: VOCABULARY,
        width,
        layers,
        context,
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const parts = [
        [l('Embeddings', 'הטמעות'), counts.embeddings],
        [l('Attention', 'קשב'), counts.attention],
        [l('Feed-forward', 'הזנה קדימה'), counts.feedForward],
        [l('Layer norms', 'נרמול'), counts.norms],
        [l('Output', 'פלט'), counts.output],
    ] as const;
    const options = (values: number[]) =>
        values.map((value) => ({ value, label: String(value) }));

    return (
        <Frame
            title={l('Plan your model', 'לתכנן את המודל')}
            hint={l(
                'Change the settings at the top of the script and see what it does to the number of parameters.',
                'שנו את ההגדרות שבראש הסקריפט וראו מה זה עושה למספר הפרמטרים.'
            )}
        >
            <div className="mb-5 grid gap-3 sm:grid-cols-2">
                {(
                    [
                        ['n_embd', [64, 128, 256, 384], width, setWidth],
                        ['n_layer', [1, 2, 4, 6], layers, setLayers],
                        ['block_size', [32, 64, 256], context, setContext],
                        ['n_head', [1, 2, 4, 8], heads, setHeads],
                    ] as const
                ).map(([name, values, value, onChange]) => (
                    <div key={name}>
                        <p className="mb-1 font-mono text-sm">
                            <bdi>{name}</bdi>
                        </p>
                        <Choice
                            label={name}
                            options={options([...values])}
                            value={value}
                            onChange={onChange}
                        />
                    </div>
                ))}
            </div>
            <div className="mb-5 grid grid-cols-2 gap-3">
                <Stat
                    label={l('Parameters', 'פרמטרים')}
                    value={total.toLocaleString('en')}
                />
                <Stat
                    label={l('Numbers per head', 'מספרים לכל ראש')}
                    value={`${width} / ${heads} = ${width / heads}`}
                />
            </div>
            <div className="space-y-2">
                {parts.map(([label, count]) => (
                    <Bar
                        key={label}
                        label={label}
                        fraction={count / total}
                        value={count.toLocaleString('en')}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default GptBlueprint;
