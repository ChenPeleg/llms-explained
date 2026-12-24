import { useState } from 'react';
import { useLocalized } from '../localized';
import { nearest, vectorOf, wordMap } from '../wordVectors';
import { Bar, Frame } from './kit';

type Group = keyof typeof wordMap;

const COLORS: Record<Group, [dot: string, text: string]> = {
    animals: ['bg-amber-500', 'fill-amber-700 dark:fill-amber-300'],
    food: ['bg-red-500', 'fill-red-700 dark:fill-red-300'],
    countries: ['bg-green-600', 'fill-green-700 dark:fill-green-300'],
    cities: ['bg-teal-500', 'fill-teal-700 dark:fill-teal-300'],
    people: ['bg-purple-500', 'fill-purple-700 dark:fill-purple-300'],
    jobs: ['bg-blue-500', 'fill-blue-700 dark:fill-blue-300'],
    verbs: ['bg-gray-500', 'fill-gray-700 dark:fill-gray-300'],
};
const groups = Object.keys(wordMap) as Group[];
const points = groups.flatMap((group) =>
    wordMap[group].map(([word, x, y]) => ({ group, word, x, y }))
);
const range = (values: number[]) => [Math.min(...values), Math.max(...values)];
const [minX, maxX] = range(points.map(({ x }) => x));
const [minY, maxY] = range(points.map(({ y }) => y));
const toX = (x: number) => 45 + ((x - minX) / (maxX - minX)) * 510;
const toY = (y: number) => 385 - ((y - minY) / (maxY - minY)) * 365;

/** Nudges overlapping labels apart, a little at a time. */
const spreadLabels = () => {
    const labels = points.map(({ x, y, ...rest }) => ({
        ...rest,
        x: toX(x),
        y: toY(y),
        halfWidth: rest.word.length * 3.3 + 2,
    }));
    for (let round = 0; round < 300; round++) {
        for (let i = 0; i < labels.length; i++) {
            for (let j = i + 1; j < labels.length; j++) {
                const [a, b] = [labels[i], labels[j]];
                const overlapX =
                    a.halfWidth + b.halfWidth - Math.abs(a.x - b.x);
                const overlapY = 13 - Math.abs(a.y - b.y);
                if (overlapX <= 0 || overlapY <= 0) continue;
                const push = (overlapY / 4) * (a.y < b.y ? -1 : 1);
                a.y += push;
                b.y -= push;
            }
        }
        for (const label of labels) {
            label.y = Math.min(392, Math.max(14, label.y));
        }
    }
    return labels;
};
const labels = spreadLabels();

const WordMap = () => {
    const { l } = useLocalized();
    const [selected, setSelected] = useState('coffee');
    const neighbours = nearest(vectorOf(selected), 6, [selected]);
    const names: Record<Group, string> = {
        animals: l('Animals', 'חיות'),
        food: l('Food and drink', 'אוכל ושתייה'),
        countries: l('Countries', 'מדינות'),
        cities: l('Cities', 'ערים'),
        people: l('People', 'אנשים'),
        jobs: l('Jobs', 'מקצועות'),
        verbs: l('Verbs', 'פעלים'),
    };

    return (
        <Frame
            title={l(
                'Real word vectors, seen from above',
                'וקטורי מילים אמיתיים במבט מלמעלה'
            )}
            hint={l(
                'Select a word to see its nearest neighbours.',
                'בחרו מילה כדי לראות את השכנות הקרובות ביותר שלה.'
            )}
        >
            <svg
                viewBox="0 0 600 400"
                className="w-full rounded-lg bg-gray-50 dark:bg-gray-900"
            >
                {labels.map(({ group, word, x, y }) => (
                    <text
                        key={word}
                        x={x}
                        y={y}
                        textAnchor="middle"
                        role="button"
                        tabIndex={0}
                        aria-pressed={word === selected}
                        onClick={() => setSelected(word)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                setSelected(word);
                            }
                        }}
                        className={`cursor-pointer ${COLORS[group][1]} ${word === selected ? 'text-[12px] font-bold underline' : 'text-[12px]'}`}
                    >
                        {word}
                    </text>
                ))}
            </svg>
            <ul className="my-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {groups.map((group) => (
                    <li key={group} className="flex items-center gap-1">
                        <span
                            className={`size-3 rounded-full ${COLORS[group][0]}`}
                        />
                        {names[group]}
                    </li>
                ))}
            </ul>
            <p className="mb-2 text-sm font-semibold">
                {l('Closest to', 'הכי קרובות ל-')} <bdi>{selected}</bdi>
            </p>
            <div className="space-y-1.5" aria-live="polite">
                {neighbours.map(({ word, score }) => (
                    <Bar
                        key={word}
                        label={word}
                        fraction={Math.max(0, score)}
                        value={score.toFixed(2)}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default WordMap;
