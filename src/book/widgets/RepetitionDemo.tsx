import { useState } from 'react';
import { useLocalized } from '../localized';
import { STORY, writeGreedily } from '../stories';
import { Frame, Slider, Stat } from './kit';

const LENGTH = 48;

const RepetitionDemo = () => {
    const { l, pick } = useLocalized();
    const [penalty, setPenalty] = useState(0);
    const words = writeGreedily(pick(STORY), LENGTH, penalty);
    const seen = new Set<string>();
    const marked = words.map((word, i) => {
        const triple = words.slice(Math.max(0, i - 2), i + 1).join(' ');
        const repeated = i >= 2 && seen.has(triple);
        seen.add(triple);
        return { word, repeated };
    });

    return (
        <Frame
            title={l('Stuck in a loop', 'תקועים בלולאה')}
            hint={l(
                'Orange words end a group of three that already appeared.',
                'מילים כתומות מסיימות שלישייה שכבר הופיעה.'
            )}
        >
            <Slider
                label={l('Frequency penalty', 'קנס תדירות')}
                value={penalty}
                min={0}
                max={1}
                step={0.05}
                format={(value) => value.toFixed(2)}
                onChange={setPenalty}
            />
            <p className="my-4 min-h-24 rounded-lg bg-gray-50 p-3 leading-loose dark:bg-gray-900/40">
                {marked.map(({ word, repeated }, i) => (
                    <span key={i}>
                        <span
                            className={
                                repeated
                                    ? 'rounded bg-orange-200 px-1 dark:bg-orange-900'
                                    : undefined
                            }
                        >
                            {word}
                        </span>{' '}
                    </span>
                ))}
            </p>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Different words', 'מילים שונות')}
                    value={String(new Set(words).size)}
                />
                <Stat
                    label={l('Repeated groups of three', 'שלישיות שחזרו')}
                    value={String(marked.filter((m) => m.repeated).length)}
                />
            </div>
        </Frame>
    );
};

export default RepetitionDemo;
