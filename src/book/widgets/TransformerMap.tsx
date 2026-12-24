import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame } from './kit';

type PartId = 'embed' | 'norm1' | 'attention' | 'norm2' | 'ffn' | 'unembed';

const TransformerMap = () => {
    const { l } = useLocalized();
    const [selected, setSelected] = useState<PartId>('attention');

    const parts: Record<PartId, { label: string; text: string }> = {
        embed: {
            label: l('Embedding + position', 'הטמעה + מיקום'),
            text: l(
                'Looks up a vector of 768 numbers for each token and adds a vector for its position.',
                'שולפת וקטור של 768 מספרים לכל טוקן ומוסיפה וקטור עבור המיקום שלו.'
            ),
        },
        norm1: {
            label: l('Normalise', 'נרמול'),
            text: l(
                'Brings each vector to a standard size, so that attention receives well-behaved numbers.',
                'מביא כל וקטור לגודל סטנדרטי, כדי שהקשב יקבל מספרים נוחים.'
            ),
        },
        attention: {
            label: l('Attention (12 heads)', 'קשב (12 ראשים)'),
            text: l(
                'Tokens exchange information. Each one gathers what is relevant to it from the tokens before it.',
                'טוקנים מחליפים מידע. כל אחד אוסף מהטוקנים שלפניו את מה שרלוונטי לו.'
            ),
        },
        norm2: {
            label: l('Normalise', 'נרמול'),
            text: l(
                'The same treatment again, before the feed-forward network.',
                'שוב אותו טיפול, לפני רשת ה-feed-forward.'
            ),
        },
        ffn: {
            label: l(
                'Feed-forward (768 → 3,072 → 768)',
                '‎Feed-forward (768 → 3,072 → 768)'
            ),
            text: l(
                'Each token is processed alone. This is where most of the parameters are.',
                'כל טוקן מעובד לבדו. כאן נמצאים רוב הפרמטרים.'
            ),
        },
        unembed: {
            label: l('Scores for 50,257 tokens', 'ציונים ל-50,257 טוקנים'),
            text: l(
                'Compares the final vector with every entry in the vocabulary. Softmax then gives probabilities for the next token.',
                'משווה את הווקטור הסופי לכל ערך באוצר המילים. softmax נותן אז הסתברויות לטוקן הבא.'
            ),
        },
    };

    const part = (id: PartId) => (
        <button
            type="button"
            aria-pressed={selected === id}
            onClick={() => setSelected(id)}
            className={`w-full rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors ${
                selected === id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/40'
                    : 'border-gray-200 hover:border-blue-300 dark:border-gray-600'
            }`}
        >
            <bdi>{parts[id].label}</bdi>
        </button>
    );
    const arrow = (
        <div aria-hidden="true" className="text-center text-gray-400">
            ↓
        </div>
    );
    const add = (
        <div className="text-center text-xs text-gray-600 dark:text-gray-400">
            ⊕ {l('add to the stream', 'הוספה לזרם')}
        </div>
    );

    return (
        <Frame
            title={l('A map of GPT-2 small', 'מפה של GPT-2 small')}
            hint={l(
                'Select any part. Data flows from top to bottom.',
                'בחרו כל חלק. הנתונים זורמים מלמעלה למטה.'
            )}
        >
            <div className="grid items-center gap-6 sm:grid-cols-2">
                <div>
                    {part('embed')}
                    {arrow}
                    <div className="rounded-xl border-2 border-dashed border-gray-300 p-3 dark:border-gray-600">
                        <p className="mb-2 text-xs font-semibold text-gray-600 dark:text-gray-400">
                            {l('Block, repeated 12 times', 'בלוק, 12 פעמים')}
                        </p>
                        <div className="space-y-1.5">
                            {part('norm1')}
                            {part('attention')}
                            {add}
                            {part('norm2')}
                            {part('ffn')}
                            {add}
                        </div>
                    </div>
                    {arrow}
                    {part('unembed')}
                </div>
                <div aria-live="polite">
                    <p className="mb-1 font-semibold">
                        <bdi>{parts[selected].label}</bdi>
                    </p>
                    <p>{parts[selected].text}</p>
                </div>
            </div>
        </Frame>
    );
};

export default TransformerMap;
