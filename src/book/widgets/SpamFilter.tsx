import { useState } from 'react';
import { naiveBayes } from '../classicNlp';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Button, Frame } from './kit';

const SPAM_EN = [
    'win a free prize now',
    'click here to claim your free money',
    'you won the lottery claim your prize today',
    'cheap pills limited offer buy now',
    'free offer click now to win money',
    'urgent your account won a cash prize',
];
const HAM_EN = [
    'are we still on for lunch today',
    'the meeting moved to monday morning',
    'can you send me the report please',
    'thanks for your help with the project',
    'mom asked when you are coming home',
    'here is the report from the meeting',
];
const SPAM_HE = [
    'זכית בפרס חינם עכשיו',
    'לחץ כאן לקבלת כסף חינם',
    'זכית בהגרלה קבל את הפרס היום',
    'מבצע מוגבל קנה עכשיו בזול',
    'הצעה חינם לחץ עכשיו לקבלת פרס',
    'דחוף החשבון שלך זכה בכסף',
];
const HAM_HE = [
    'אנחנו עדיין נפגשים לצהריים היום',
    'הפגישה עברה ליום שני בבוקר',
    'אפשר לשלוח לי את הדוח בבקשה',
    'תודה על העזרה שלך עם הפרויקט',
    'אמא שאלה מתי אתה מגיע הביתה',
    'הנה הדוח מהפגישה של היום',
];

const SpamFilter = () => {
    const { l, language } = useLocalized();
    const hebrew = language === 'he';
    const spam = hebrew ? SPAM_HE : SPAM_EN;
    const ham = hebrew ? HAM_HE : HAM_EN;
    const samples = hebrew
        ? ['לחץ כאן לקבלת הדוח', 'קבל פרס חינם היום', 'תודה על הפגישה בבוקר']
        : [
              'click here for the report',
              'claim your free prize today',
              'thanks for the meeting this morning',
          ];
    const [written, setWritten] = useState<string>();
    const text = written ?? samples[0];
    const { votes, probability } = naiveBayes(spam, ham)(text);

    return (
        <Frame
            title={l(
                'A spam filter you can look inside',
                'מסנן ספאם שאפשר להציץ לתוכו'
            )}
            hint={l(
                'Red words vote for spam, green words against. Grey words were never seen in training.',
                'מילים אדומות מצביעות בעד ספאם, ירוקות נגד. מילים אפורות לא נראו באימון.'
            )}
        >
            <input
                maxLength={120}
                aria-label={l('Message', 'הודעה')}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 dark:border-gray-600 dark:bg-gray-900"
                value={text}
                onChange={(event) => setWritten(event.target.value)}
            />
            <div className="my-3 flex flex-wrap gap-2">
                {samples.map((sample) => (
                    <Button key={sample} onClick={() => setWritten(sample)}>
                        {sample}
                    </Button>
                ))}
            </div>
            <div className="mb-4 flex flex-wrap gap-2">
                {votes.map(({ word, vote }, i) => (
                    <span
                        key={i}
                        className={`rounded px-2 py-1 text-center ${
                            vote === undefined
                                ? 'bg-gray-100 dark:bg-gray-700'
                                : vote > 0
                                  ? 'bg-red-100 dark:bg-red-900/60'
                                  : 'bg-green-100 dark:bg-green-900/60'
                        }`}
                    >
                        {word}
                        <span dir="ltr" className="block font-mono text-[11px]">
                            {vote === undefined
                                ? '–'
                                : `${vote > 0 ? '+' : ''}${vote.toFixed(2)}`}
                        </span>
                    </span>
                ))}
            </div>
            <div aria-live="polite">
                <Bar
                    label={l('Spam', 'ספאם')}
                    fraction={probability}
                    value={percent(probability)}
                />
            </div>
            <details className="mt-4 text-sm">
                <summary className="cursor-pointer font-medium">
                    {l(
                        'Show the 12 training messages',
                        'הצגת 12 הודעות האימון'
                    )}
                </summary>
                <div className="mt-2 grid gap-4 sm:grid-cols-2">
                    {[
                        { name: l('Spam', 'ספאם'), messages: spam },
                        { name: l('Not spam', 'לא ספאם'), messages: ham },
                    ].map(({ name, messages }) => (
                        <div key={name}>
                            <p className="font-semibold">{name}</p>
                            <ul className="list-inside list-disc">
                                {messages.map((message) => (
                                    <li key={message}>{message}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </details>
        </Frame>
    );
};

export default SpamFilter;
