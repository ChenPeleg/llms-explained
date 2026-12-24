import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame } from './kit';

/** Counted with the r50k_base, cl100k_base and o200k_base vocabularies. */
const SAMPLES = [
    {
        id: 'english',
        text: 'I love reading books in the evening.',
        counts: [8, 8, 8],
    },
    {
        id: 'hebrew',
        text: 'אני אוהב לקרוא ספרים בערב.',
        counts: [30, 25, 10],
    },
    {
        id: 'arabic',
        text: 'أحب قراءة الكتب في المساء.',
        counts: [25, 16, 8],
    },
    {
        id: 'japanese',
        text: '私は夜に本を読むのが好きです。',
        counts: [22, 16, 11],
    },
    {
        id: 'code',
        text: 'for (let i = 0; i < 10; i++) {',
        counts: [14, 16, 16],
    },
    {
        id: 'long',
        text: 'Supercalifragilisticexpialidocious',
        counts: [11, 11, 10],
    },
] as const;

const GENERATIONS = ['GPT-2 (50k)', 'GPT-4 (100k)', 'GPT-4o (200k)'];
const MAX_COUNT = 30;

const TokenizerCompare = () => {
    const { l } = useLocalized();
    const [selected, setSelected] =
        useState<(typeof SAMPLES)[number]['id']>('hebrew');
    const names = {
        english: l('English', 'אנגלית'),
        hebrew: l('Hebrew', 'עברית'),
        arabic: l('Arabic', 'ערבית'),
        japanese: l('Japanese', 'יפנית'),
        code: l('Code', 'קוד'),
        long: l('Long word', 'מילה ארוכה'),
    };
    const sample = SAMPLES.find(({ id }) => id === selected)!;

    return (
        <Frame
            title={l(
                'Three generations of GPT vocabularies',
                'שלושה דורות של אוצרות מילים של GPT'
            )}
            hint={l(
                'Number of tokens for the same text.',
                'מספר הטוקנים עבור אותו טקסט.'
            )}
        >
            <Choice
                label={l('Text', 'טקסט')}
                value={selected}
                onChange={setSelected}
                options={SAMPLES.map(({ id }) => ({
                    value: id,
                    label: names[id],
                }))}
            />
            <p
                dir="auto"
                className="my-4 rounded-lg bg-gray-50 p-3 text-center font-medium break-words dark:bg-gray-900/40"
            >
                {sample.text}
            </p>
            <div className="space-y-2">
                {GENERATIONS.map((generation, i) => (
                    <Bar
                        key={generation}
                        label={generation}
                        fraction={sample.counts[i] / MAX_COUNT}
                        value={String(sample.counts[i])}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default TokenizerCompare;
