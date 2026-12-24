import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Stat } from './kit';

const QualityFilter = () => {
    const { l } = useLocalized();
    const [active, setActive] = useState<string[]>([]);
    const pages = [
        {
            good: true,
            kind: l('Encyclopedia', 'אנציקלופדיה'),
            text: l(
                'The heart pumps blood through the body. It beats about 100,000 times a day.',
                'הלב מזרים דם בכל הגוף. הוא פועם בערך 100,000 פעמים ביום.'
            ),
        },
        {
            good: false,
            kind: l('Menu', 'תפריט'),
            text: l(
                'Home | Shop | Login | Cart (0) | Contact | Help',
                'בית | חנות | התחברות | סל (0) | צור קשר | עזרה'
            ),
        },
        {
            good: false,
            kind: l('Advert', 'פרסומת'),
            text: l(
                'BUY NOW!!! Best price!!! Buy now and save 90%!!!',
                'קנו עכשיו!!! המחיר הטוב ביותר!!! קנו עכשיו וחסכו 90%!!!'
            ),
        },
        {
            good: true,
            kind: l('Poem', 'שיר'),
            text: l(
                'Evening falls, / the harbour sleeps, / one lamp still burns',
                'הערב יורד, / הנמל ישן, / מנורה אחת עוד דולקת'
            ),
        },
        {
            good: true,
            kind: l('Code', 'קוד'),
            text: 'for (let i = 0; i < 10; i++) { total += prices[i]; }',
        },
        {
            good: true,
            kind: l('Forum', 'פורום'),
            text: l(
                'I had the same problem. Restarting the router twice solved it for me.',
                'הייתה לי אותה בעיה. הפעלה מחדש של הנתב פעמיים פתרה אותה אצלי.'
            ),
        },
        {
            good: false,
            kind: l('Keyword spam', 'ספאם מילות מפתח'),
            text: l(
                'cheap flights cheap flights cheap hotel cheap flights cheap hotel cheap flights.',
                'טיסות זולות טיסות זולות מלון זול טיסות זולות מלון זול טיסות זולות.'
            ),
        },
        {
            good: false,
            kind: l('Fragment', 'קטע'),
            text: l('Read more', 'קראו עוד'),
        },
    ];
    const words = (text: string) => text.match(/[\p{L}\p{N}]+/gu) ?? [];
    const rules = [
        {
            id: 'length',
            name: l('At least 5 words', 'לפחות 5 מילים'),
            passes: (t: string) => words(t).length >= 5,
        },
        {
            id: 'ending',
            name: l('Ends with punctuation', 'מסתיים בסימן פיסוק'),
            passes: (t: string) => /[.!?]$/.test(t),
        },
        {
            id: 'symbols',
            name: l('Few symbols', 'מעט סימנים'),
            passes: (t: string) =>
                (t.match(/[^\p{L}\p{N}\s.,]/gu) ?? []).length / t.length < 0.06,
        },
        {
            id: 'repeat',
            name: l('Words rarely repeat', 'מילים כמעט לא חוזרות'),
            passes: (t: string) =>
                new Set(words(t)).size / words(t).length > 0.7,
        },
    ];
    const judged = pages.map((page) => ({
        ...page,
        failed: rules.filter(
            ({ id, passes }) => active.includes(id) && !passes(page.text)
        ),
    }));
    const count = (good: boolean, kept: boolean) =>
        judged.filter((p) => p.good === good && !p.failed.length === kept)
            .length;

    return (
        <Frame
            title={l('Build your own filter', 'בנו מסנן משלכם')}
            hint={l(
                'Switch rules on. Green pages are worth keeping, red ones are not.',
                'הפעילו כללים. את הדפים הירוקים כדאי לשמור, את האדומים לא.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {rules.map(({ id, name }) => (
                    <label
                        key={id}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600"
                    >
                        <input
                            type="checkbox"
                            checked={active.includes(id)}
                            onChange={() =>
                                setActive(
                                    active.includes(id)
                                        ? active.filter((a) => a !== id)
                                        : [...active, id]
                                )
                            }
                        />
                        {name}
                    </label>
                ))}
            </div>
            <ul className="mb-4 space-y-2">
                {judged.map(({ kind, text, good, failed }) => (
                    <li
                        key={kind}
                        className={`rounded border-s-4 bg-gray-50 px-3 py-1.5 text-sm dark:bg-gray-900/40 ${good ? 'border-green-500' : 'border-red-500'} ${failed.length ? 'opacity-50' : ''}`}
                    >
                        <strong>{kind}</strong>
                        {failed.length > 0 && (
                            <span>
                                {' '}
                                ({l('removed', 'הוסר')}:{' '}
                                {failed.map((r) => r.name).join(', ')})
                            </span>
                        )}
                        <bdi
                            className={`block ${failed.length ? 'line-through' : ''}`}
                        >
                            {text}
                        </bdi>
                    </li>
                ))}
            </ul>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Bad pages still in', 'דפים רעים שנשארו')}
                    value={`${count(false, true)}/4`}
                />
                <Stat
                    label={l('Good pages lost', 'דפים טובים שאבדו')}
                    value={`${count(true, false)}/4`}
                />
            </div>
        </Frame>
    );
};

export default QualityFilter;
