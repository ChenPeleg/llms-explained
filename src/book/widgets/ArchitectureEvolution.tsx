import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame } from './kit';

const ArchitectureEvolution = () => {
    const { l } = useLocalized();
    const [selected, setSelected] = useState('3');
    const learned = l('Learned', 'נלמד');
    const own = l('Own keys and values per head', 'מפתחות וערכים לכל ראש');
    const none = l('None', 'אין');
    const models = [
        [
            'Transformer',
            '2017',
            '213M',
            l('Sine waves', 'גלי סינוס'),
            l('LayerNorm, after', 'אחרי הבלוק: LayerNorm'),
            'ReLU',
            own,
            none,
        ],
        [
            'GPT-2 XL',
            '2019',
            '1.5B',
            learned,
            l('LayerNorm, before', 'לפני הבלוק: LayerNorm'),
            'GELU',
            own,
            none,
        ],
        [
            'Llama 2 7B',
            '2023',
            '7B',
            'RoPE',
            l('RMSNorm, before', 'לפני הבלוק: RMSNorm'),
            'SwiGLU',
            own,
            none,
        ],
        [
            'Llama 3 8B',
            '2024',
            '8B',
            'RoPE',
            l('RMSNorm, before', 'לפני הבלוק: RMSNorm'),
            'SwiGLU',
            l('4 heads share one (GQA)', '4 ראשים חולקים אחד (GQA)'),
            none,
        ],
        [
            'DeepSeek-V3',
            '2024',
            '671B',
            'RoPE',
            l('RMSNorm, before', 'לפני הבלוק: RMSNorm'),
            'SwiGLU',
            l('Stored compressed (MLA)', 'נשמר דחוס (MLA)'),
            l('256 per layer, 8 active', '256 בכל שכבה, 8 פעילים'),
        ],
    ];
    const rows = [
        l('Year', 'שנה'),
        l('Parameters', 'פרמטרים'),
        l('Position', 'מיקום'),
        l('Normalisation', 'נרמול'),
        l('Feed-forward', 'רשת קדמית'),
        l('Attention', 'קשב'),
        l('Experts', 'מומחים'),
    ];
    const index = Number(selected);
    const model = models[index];
    const before = models[index - 1];

    return (
        <Frame
            title={l('What changed?', 'מה השתנה?')}
            hint={l(
                'Highlighted parts differ from the previous model in the list.',
                'החלקים המודגשים שונים מהמודל הקודם ברשימה.'
            )}
        >
            <Choice
                label={l('Model', 'מודל')}
                value={selected}
                onChange={setSelected}
                options={models.map(([name], i) => ({
                    value: String(i),
                    label: name,
                }))}
            />
            <dl
                className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm"
                aria-live="polite"
            >
                {rows.map((row, i) => {
                    const changed =
                        i > 1 && before && before[i + 1] !== model[i + 1];
                    return (
                        <div key={row} className="contents">
                            <dt className="py-1 text-gray-600 dark:text-gray-400">
                                {row}
                            </dt>
                            <dd
                                className={`rounded px-2 py-1 ${changed ? 'bg-amber-100 font-semibold dark:bg-amber-900/60' : ''}`}
                            >
                                <bdi>{model[i + 1]}</bdi>
                            </dd>
                        </div>
                    );
                })}
            </dl>
        </Frame>
    );
};

export default ArchitectureEvolution;
