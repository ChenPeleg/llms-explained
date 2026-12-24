import { useState } from 'react';
import { useLocalized, type Localized } from '../localized';
import { Choice, Frame } from './kit';

type Track = 'networks' | 'language' | 'hardware';

interface HistoryEvent {
    year: number;
    track: Track;
    title: Localized;
    detail: Localized;
}

const event = (
    year: number,
    track: Track,
    titleEn: string,
    titleHe: string,
    en: string,
    he: string
): HistoryEvent => ({
    year,
    track,
    title: { en: titleEn, he: titleHe },
    detail: { en, he },
});

const EVENTS: HistoryEvent[] = [
    event(
        1943,
        'networks',
        'The artificial neuron',
        'הנוירון המלאכותי',
        'McCulloch and Pitts describe a neuron as a logical threshold unit.',
        'מקולוך ופיטס מתארים נוירון כיחידת סף לוגית.'
    ),
    event(
        1948,
        'language',
        'Shannon models English',
        'שאנון ממדל אנגלית',
        'Information theory treats text as a statistical process and introduces n-gram approximations of English.',
        'תורת האינפורמציה מתייחסת לטקסט כתהליך סטטיסטי ומציגה קירובי n-gram לאנגלית.'
    ),
    event(
        1949,
        'networks',
        'Hebbian learning',
        'למידה הביאנית',
        'Hebb proposes that connections strengthen when neurons are active together.',
        'הב מציע שקשרים מתחזקים כאשר נוירונים פעילים יחד.'
    ),
    event(
        1950,
        'language',
        'The imitation game',
        'משחק החיקוי',
        'Turing asks whether machines can think, and proposes conversation as the test.',
        'טיורינג שואל אם מכונות יכולות לחשוב, ומציע שיחה כמבחן.'
    ),
    event(
        1954,
        'language',
        'Georgetown–IBM demo',
        'הדגמת ג׳ורג׳טאון–IBM',
        'A computer translates more than sixty selected Russian sentences using six grammar rules.',
        'מחשב מתרגם יותר משישים משפטים נבחרים מרוסית בעזרת שישה כללי דקדוק.'
    ),
    event(
        1956,
        'networks',
        'Dartmouth workshop',
        'סדנת דארטמות׳',
        'The field gets its name: artificial intelligence.',
        'התחום מקבל את שמו: בינה מלאכותית.'
    ),
    event(
        1958,
        'networks',
        'The perceptron',
        'הפרספטרון',
        'Rosenblatt publishes a neuron-like model that learns its own weights from examples.',
        'רוזנבלט מפרסם מודל דמוי נוירון הלומד את משקליו מדוגמאות.'
    ),
    event(
        1966,
        'language',
        'ELIZA and ALPAC',
        'ELIZA ודו״ח ALPAC',
        'A pattern-matching chatbot fascinates users, while a US report leads to cuts in machine translation funding.',
        'צ׳אטבוט מבוסס תבניות מרתק משתמשים, ודו״ח אמריקאי מוביל לקיצוץ במימון תרגום המכונה.'
    ),
    event(
        1969,
        'networks',
        'Perceptrons, the book',
        'הספר Perceptrons',
        'Minsky and Papert prove what single-layer networks cannot compute.',
        'מינסקי ופפרט מוכיחים מה רשתות חד-שכבתיות אינן יכולות לחשב.'
    ),
    event(
        1986,
        'networks',
        'Backpropagation takes off',
        'התפשטות לאחור ממריאה',
        'Rumelhart, Hinton and Williams show hidden layers learning useful representations.',
        'רומלהארט, הינטון וויליאמס מראים ששכבות חבויות לומדות ייצוגים שימושיים.'
    ),
    event(
        1990,
        'language',
        'Statistical translation',
        'תרגום סטטיסטי',
        'IBM researchers learn translation from parallel text instead of handwritten rules.',
        'חוקרי IBM לומדים תרגום מטקסטים מקבילים במקום מכללים כתובים ביד.'
    ),
    event(
        1997,
        'networks',
        'LSTM',
        'LSTM',
        'Hochreiter and Schmidhuber give recurrent networks a memory that gradients can survive.',
        'הוכרייטר ושמידהובר מעניקים לרשתות רקורנטיות זיכרון שהגרדיאנטים שורדים בו.'
    ),
    event(
        2003,
        'language',
        'Neural language model',
        'מודל שפה נוירוני',
        'Bengio and colleagues learn word vectors and next-word prediction together.',
        'בנג׳יו ועמיתיו לומדים יחד וקטורי מילים וחיזוי של המילה הבאה.'
    ),
    event(
        2007,
        'hardware',
        'CUDA',
        'CUDA',
        'NVIDIA makes graphics processors programmable for general computation.',
        'NVIDIA מאפשרת לתכנת מעבדים גרפיים לחישוב כללי.'
    ),
    event(
        2009,
        'hardware',
        'ImageNet',
        'ImageNet',
        'A huge labelled image dataset becomes the proving ground for vision models.',
        'מאגר תמונות מתויג עצום הופך לזירת המבחן של מודלי ראייה.'
    ),
    event(
        2012,
        'networks',
        'AlexNet',
        'AlexNet',
        'A deep network trained on two GPUs wins the ImageNet challenge by a wide margin.',
        'רשת עמוקה שאומנה על שני GPU מנצחת בתחרות ImageNet בפער גדול.'
    ),
    event(
        2013,
        'language',
        'Word2Vec',
        'Word2Vec',
        'Fast training puts good word vectors in everyone’s hands.',
        'אימון מהיר הופך וקטורי מילים טובים לנגישים לכולם.'
    ),
    event(
        2014,
        'language',
        'Seq2seq and attention',
        'Seq2seq וקשב',
        'Networks translate whole sentences, and attention lets them look back at the source.',
        'רשתות מתרגמות משפטים שלמים, וקשב מאפשר להן להביט חזרה אל המקור.'
    ),
    event(
        2016,
        'hardware',
        'TPUs announced',
        'הכרזה על TPU',
        'Google reveals custom chips built for neural networks.',
        'גוגל חושפת שבבים ייעודיים לרשתות נוירונים.'
    ),
    event(
        2017,
        'networks',
        'The Transformer',
        'הטרנספורמר',
        '“Attention Is All You Need” removes recurrence, making training far more parallel.',
        'המאמר Attention Is All You Need מוותר על הרקורסיה ומאפשר אימון מקבילי הרבה יותר.'
    ),
    event(
        2018,
        'language',
        'GPT and BERT',
        'GPT ו-BERT',
        'Pre-train once on raw text, then adapt to many tasks.',
        'אימון מקדים אחד על טקסט גולמי, ואז התאמה למשימות רבות.'
    ),
    event(
        2020,
        'language',
        'GPT-3',
        'GPT-3',
        'With 175 billion parameters, a model picks up tasks from examples in its prompt.',
        'עם 175 מיליארד פרמטרים, מודל לומד משימות מדוגמאות שבפרומפט.'
    ),
    event(
        2022,
        'language',
        'ChatGPT',
        'ChatGPT',
        'An instruction-following model with a chat box reaches the general public.',
        'מודל שממלא הוראות, עם תיבת צ׳אט, מגיע לציבור הרחב.'
    ),
    event(
        2024,
        'language',
        'Reasoning models',
        'מודלי חשיבה',
        'OpenAI o1 is trained to spend more computation thinking before it answers.',
        'OpenAI o1 מאומן להשקיע יותר חישוב בחשיבה לפני שהוא עונה.'
    ),
];

const TRACK_COLORS: Record<Track, string> = {
    networks: 'bg-blue-500',
    language: 'bg-violet-500',
    hardware: 'bg-amber-500',
};

const HistoryTimeline = () => {
    const { l, pick } = useLocalized();
    const [track, setTrack] = useState<Track | 'all'>('all');
    const [openTitle, setOpenTitle] = useState(EVENTS[0].title.en);
    const visible = EVENTS.filter((e) => track === 'all' || e.track === track);

    return (
        <Frame
            title={l('Timeline', 'ציר הזמן')}
            hint={l(
                'Filter by storyline and select an event to read about it.',
                'סננו לפי קו עלילה ובחרו אירוע כדי לקרוא עליו.'
            )}
        >
            <Choice
                label={l('Storyline', 'קו עלילה')}
                value={track}
                onChange={setTrack}
                options={[
                    { value: 'all', label: l('Everything', 'הכול') },
                    {
                        value: 'networks',
                        label: l('Neural networks', 'רשתות נוירונים'),
                    },
                    { value: 'language', label: l('Language', 'שפה') },
                    {
                        value: 'hardware',
                        label: l('Data and hardware', 'נתונים וחומרה'),
                    },
                ]}
            />
            <ol className="mt-5 border-s-2 border-gray-200 dark:border-gray-600">
                {visible.map((item) => {
                    const isOpen = item.title.en === openTitle;
                    return (
                        <li key={item.title.en} className="relative ps-5 pb-2">
                            <span
                                className={`absolute -start-[7px] top-2 h-3 w-3 rounded-full ${TRACK_COLORS[item.track]}`}
                                aria-hidden="true"
                            />
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() =>
                                    setOpenTitle(isOpen ? '' : item.title.en)
                                }
                                className="flex items-baseline gap-2 rounded px-1 text-start hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
                                    {item.year}
                                </span>
                                <span className="font-medium">
                                    {pick(item.title)}
                                </span>
                            </button>
                            {isOpen && (
                                <p className="px-1 text-sm text-gray-600 dark:text-gray-300">
                                    {pick(item.detail)}
                                </p>
                            )}
                        </li>
                    );
                })}
            </ol>
        </Frame>
    );
};

export default HistoryTimeline;
