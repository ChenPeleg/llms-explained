import { useMemo, useState } from 'react';
import { useLocalized } from '../localized';
import { percent, sampleIndex } from '../math';
import { followers, STORY } from '../stories';
import { Button, Frame } from './kit';

const YouAreTheDecoder = () => {
    const { l, language, pick } = useLocalized();
    const story = pick(STORY);
    const table = useMemo(() => followers(story), [story]);
    const [written, setWritten] = useState<{
        language: string;
        words: string[];
    }>();
    // After a language change, begin again.
    const words =
        written?.language === language ? written.words : [story.split(' ')[0]];
    const candidates = table.get(words[words.length - 1])!;
    const add = (word: string) =>
        setWritten({ language, words: [...words, word] });
    const full = words.length >= 60;

    return (
        <Frame
            title={l('Choose the next word', 'בחרו את המילה הבאה')}
            hint={l(
                'The percentages are what this small model learned from its story.',
                'האחוזים הם מה שהמודל הקטן הזה למד מהסיפור שלו.'
            )}
        >
            <p className="mb-4 min-h-16 rounded-lg bg-gray-50 p-3 leading-relaxed dark:bg-gray-900/40">
                {words.join(' ')} <span aria-hidden="true">▍</span>
            </p>
            <div className="mb-4 flex flex-wrap gap-2">
                {candidates.map(({ word, probability }) => (
                    <button
                        key={word}
                        type="button"
                        disabled={full}
                        onClick={() => add(word)}
                        className="cursor-pointer rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:border-blue-500 hover:bg-blue-50 disabled:opacity-50 dark:border-gray-600 dark:hover:bg-blue-950"
                    >
                        <bdi className="font-semibold">{word}</bdi>{' '}
                        <span className="text-gray-600 dark:text-gray-400">
                            {percent(probability)}
                        </span>
                    </button>
                ))}
            </div>
            <div className="flex flex-wrap gap-2">
                <Button
                    primary
                    disabled={full}
                    onClick={() =>
                        add(
                            candidates[
                                sampleIndex(
                                    candidates.map((c) => c.probability),
                                    Math.random()
                                )
                            ].word
                        )
                    }
                >
                    {l('Draw at random', 'הגרלה')}
                </Button>
                <Button disabled={full} onClick={() => add(candidates[0].word)}>
                    {l('Take the likeliest', 'לקחת את הסבירה ביותר')}
                </Button>
                <Button onClick={() => setWritten(undefined)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
        </Frame>
    );
};

export default YouAreTheDecoder;
