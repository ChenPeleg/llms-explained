import { useEffect, useState } from 'react';
import {
    loadTokenizer,
    type Tokenize,
    type VocabularyName,
} from '../gptTokenizers';
import { useLocalized } from '../localized';
import { Button, Choice, Frame, Stat } from './kit';

const COLORS = [
    'bg-blue-100 dark:bg-blue-900/60',
    'bg-green-100 dark:bg-green-900/60',
    'bg-amber-100 dark:bg-amber-900/60',
    'bg-purple-100 dark:bg-purple-900/60',
    'bg-pink-100 dark:bg-pink-900/60',
];

const SAMPLES = [
    'Tokenization splits unbelievably long words.',
    'אני אוהב לקרוא ספרים בערב.',
    'for (let i = 0; i < 10; i++) {',
    'strawberry 12345678 👩‍🚀',
];

const visible = (text: string) =>
    text.replaceAll(' ', '·').replaceAll('\n', '↵').replaceAll('\t', '→');

const TokenizerLab = () => {
    const { l } = useLocalized();
    const [text, setText] = useState(SAMPLES[0]);
    const [vocabulary, setVocabulary] = useState<VocabularyName>('o200k');
    const [loaded, setLoaded] = useState<{
        name: VocabularyName;
        tokenize: Tokenize;
    }>();
    const [failed, setFailed] = useState<VocabularyName>();

    useEffect(() => {
        let current = true;
        loadTokenizer(vocabulary).then(
            (tokenize) => current && setLoaded({ name: vocabulary, tokenize }),
            () => current && setFailed(vocabulary)
        );
        return () => {
            current = false;
        };
    }, [vocabulary]);

    const tokens =
        loaded?.name === vocabulary ? loaded.tokenize(text) : undefined;
    const characters = Array.from(text).length;

    return (
        <Frame
            title={l('Tokenizer lab', 'מעבדת טוקנים')}
            hint={l(
                'Each coloured box is one token, and the number below it is what the model receives. A dot marks a space.',
                'כל תיבה צבעונית היא טוקן אחד, והמספר שמתחתיה הוא מה שהמודל מקבל. נקודה מסמנת רווח.'
            )}
        >
            <Choice
                label={l('Vocabulary', 'אוצר מילים')}
                value={vocabulary}
                onChange={setVocabulary}
                options={[
                    { value: 'r50k', label: 'GPT-2' },
                    { value: 'cl100k', label: 'GPT-4' },
                    { value: 'o200k', label: 'GPT-4o' },
                ]}
            />
            <textarea
                dir="auto"
                rows={3}
                maxLength={2000}
                aria-label={l('Text to split', 'טקסט לפיצול')}
                className="mt-4 w-full rounded-lg border border-gray-300 bg-white p-3 dark:border-gray-600 dark:bg-gray-900"
                value={text}
                onChange={(event) => setText(event.target.value)}
            />
            <div className="my-3 flex flex-wrap gap-2">
                {[
                    l('English', 'אנגלית'),
                    l('Hebrew', 'עברית'),
                    l('Code', 'קוד'),
                    l('Oddities', 'מוזרויות'),
                ].map((label, i) => (
                    <Button key={label} onClick={() => setText(SAMPLES[i])}>
                        {label}
                    </Button>
                ))}
            </div>
            {tokens ? (
                <>
                    <div className="mb-4 grid grid-cols-3 gap-2">
                        <Stat
                            label={l('Tokens', 'טוקנים')}
                            value={String(tokens.length)}
                        />
                        <Stat
                            label={l('Characters', 'תווים')}
                            value={String(characters)}
                        />
                        <Stat
                            label={l('Characters per token', 'תווים לטוקן')}
                            value={
                                tokens.length
                                    ? (characters / tokens.length).toFixed(1)
                                    : '–'
                            }
                        />
                    </div>
                    <div
                        dir={
                            /^[^A-Za-z]*[\u0590-\u07ff]/.test(text)
                                ? 'rtl'
                                : 'ltr'
                        }
                        className="flex max-h-72 flex-wrap gap-1 overflow-y-auto"
                    >
                        {tokens.map(({ id, text: piece }, i) => (
                            <span
                                key={i}
                                className={`rounded px-1.5 py-1 text-center ${COLORS[i % COLORS.length]}`}
                            >
                                <bdi className="block font-mono text-sm whitespace-pre">
                                    {visible(piece)}
                                </bdi>
                                <span className="block font-mono text-[10px] text-gray-600 dark:text-gray-300">
                                    {id}
                                </span>
                            </span>
                        ))}
                    </div>
                </>
            ) : (
                <p role="status">
                    {failed === vocabulary
                        ? l(
                              'The vocabulary could not be downloaded. Check your connection and reload the page.',
                              'לא הצלחנו להוריד את אוצר המילים. בדקו את החיבור וטענו מחדש את העמוד.'
                          )
                        : l('Loading the vocabulary…', 'טוען את אוצר המילים…')}
                </p>
            )}
        </Frame>
    );
};

export default TokenizerLab;
