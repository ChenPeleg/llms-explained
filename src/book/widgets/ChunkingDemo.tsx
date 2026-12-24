import { useState } from 'react';
import { useLocalized } from '../localized';
import { splitWords } from '../retrieval';
import { Frame, Slider, Stat } from './kit';

const ChunkingDemo = () => {
    const { l } = useLocalized();
    const [size, setSize] = useState(12);
    const [overlap, setOverlap] = useState(0);
    const text = l(
        'The new headphones have a battery life of thirty hours. They can be returned within fourteen days if the seal is intact. After that the warranty of two years applies. It does not cover damage by water.',
        'לאוזניות החדשות יש סוללה לשלושים שעות. אפשר להחזיר אותן בתוך ארבעה עשר ימים אם החותם שלם. אחרי זה חלה אחריות של שנתיים. היא לא מכסה נזק ממים או מנפילה.'
    );
    const words = text.split(' ');
    const shared = Math.min(overlap, size - 1);
    const sections = splitWords(words.length, size, shared);
    // Sentences that no section contains as a whole.
    const ends = words.flatMap((word, i) =>
        word.endsWith('.') ? [i + 1] : []
    );
    const torn = ends.filter((end, s) => {
        const start = s ? ends[s - 1] : 0;
        return !sections.some(([a, b]) => a <= start && b >= end);
    }).length;

    return (
        <Frame
            title={l('Cut the text', 'חתכו את הטקסט')}
            hint={l(
                'Overlapping words are highlighted.',
                'מילים חופפות מודגשות.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Words per section', 'מילים בכל קטע')}
                    value={size}
                    min={4}
                    max={36}
                    onChange={setSize}
                />
                <Slider
                    label={l('Overlap', 'חפיפה')}
                    value={shared}
                    min={0}
                    max={Math.min(20, size - 1)}
                    onChange={setOverlap}
                />
            </div>
            <ol className="mb-4 space-y-2">
                {sections.map(([start, end], i) => (
                    <li
                        key={start}
                        className="rounded-lg border border-gray-300 p-2 text-sm dark:border-gray-600"
                    >
                        {words.slice(start, end).map((word, j) => (
                            <span
                                key={j}
                                className={
                                    i > 0 && start + j < sections[i - 1][1]
                                        ? 'bg-amber-200 dark:bg-amber-800'
                                        : ''
                                }
                            >
                                {word}{' '}
                            </span>
                        ))}
                    </li>
                ))}
            </ol>
            <div className="grid grid-cols-3 gap-2" aria-live="polite">
                <Stat
                    label={l('Sections', 'קטעים')}
                    value={String(sections.length)}
                />
                <Stat
                    label={l('Words stored', 'מילים שנשמרו')}
                    value={String(
                        sections.reduce((sum, [a, b]) => sum + b - a, 0)
                    )}
                />
                <Stat
                    label={l('Torn sentences', 'משפטים קרועים')}
                    value={`${torn}/${ends.length}`}
                />
            </div>
        </Frame>
    );
};

export default ChunkingDemo;
