import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { jaccard, minHash, shingles, signatureMatch } from '../nearDuplicates';
import { Frame, Slider, Stat } from './kit';

const NearDuplicates = () => {
    const { l, language } = useLocalized();
    const examples = [
        l(
            'The storm reached the coast on Monday night and left thousands of homes without power until the next morning.',
            'הסופה הגיעה לחוף ביום שני בלילה והשאירה אלפי בתים בלי חשמל עד הבוקר שלמחרת.'
        ),
        l(
            'The storm reached the coast on Tuesday night and left thousands of homes without power until the next morning.',
            'הסופה הגיעה לחוף ביום שלישי בלילה והשאירה אלפי בתים בלי חשמל עד הבוקר שלמחרת.'
        ),
    ];
    const [typed, setTyped] = useState<{ language: string; texts: string[] }>();
    const [length, setLength] = useState(32);
    const texts = typed?.language === language ? typed.texts : examples;
    const [a, b] = texts.map((text) => shingles(text));
    const shared = [...a].filter((item) => b.has(item)).length;

    return (
        <Frame
            title={l('Almost the same?', 'כמעט אותו דבר?')}
            hint={l(
                'Edit the texts. The pieces have three words each.',
                'ערכו את הטקסטים. בכל חתיכה יש שלוש מילים.'
            )}
        >
            <div className="mb-4 grid gap-3 sm:grid-cols-2">
                {texts.map((text, i) => (
                    <textarea
                        key={i}
                        rows={4}
                        dir="auto"
                        value={text}
                        aria-label={`${l('Text', 'טקסט')} ${'AB'[i]}`}
                        onChange={(event) =>
                            setTyped({
                                language,
                                texts: texts.map((t, j) =>
                                    i === j ? event.target.value : t
                                ),
                            })
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white p-2 text-sm dark:border-gray-600 dark:bg-gray-900"
                    />
                ))}
            </div>
            <Slider
                label={l(
                    'Length of the MinHash signature',
                    'אורך חתימת MinHash'
                )}
                value={length}
                min={8}
                max={256}
                step={8}
                onChange={setLength}
            />
            <div
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
                aria-live="polite"
            >
                <Stat
                    label={l('Shared pieces', 'חתיכות משותפות')}
                    value={String(shared)}
                />
                <Stat
                    label={l('All pieces', 'כל החתיכות')}
                    value={String(a.size + b.size - shared)}
                />
                <Stat
                    label={l('Jaccard similarity', 'דמיון ז׳קאר')}
                    value={percent(jaccard(a, b))}
                />
                <Stat
                    label={l('Estimate by MinHash', 'אומדן של MinHash')}
                    value={percent(
                        signatureMatch(minHash(a, length), minHash(b, length))
                    )}
                />
            </div>
        </Frame>
    );
};

export default NearDuplicates;
