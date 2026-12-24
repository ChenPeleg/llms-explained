import { useState, type FormEvent } from 'react';
import { Language } from '../../models/Language';
import { useLocalized } from '../localized';
import { Button, Frame } from './kit';

interface Script {
    greeting: string;
    /** First match wins; `$1` is the captured text with pronouns swapped. */
    rules: [RegExp, string[]][];
    swaps: Record<string, string>;
    fallback: string[];
}

const ENGLISH: Script = {
    greeting: 'How do you do. Please tell me your problem.',
    rules: [
        [
            /\bi need (.+)/i,
            ['Why do you need $1?', 'Would it really help you to get $1?'],
        ],
        [
            /\bi(?: am|'m) (.+)/i,
            [
                'How long have you been $1?',
                'Do you believe it is normal to be $1?',
            ],
        ],
        [
            /\bi feel (.+)/i,
            ['Do you often feel $1?', 'What makes you feel $1?'],
        ],
        [/\bi (?:can't|cannot) (.+)/i, ['What would happen if you could $1?']],
        [
            /\b(mother|father|mom|dad|sister|brother)\b/i,
            [
                'Tell me more about your family.',
                'How do you get along with your $1?',
            ],
        ],
        [/\bbecause\b/i, ['Is that the real reason?']],
        [/\byou are (.+)/i, ['What makes you think I am $1?']],
        [/\bcomputers?\b|\bmachines?\b/i, ['Do computers worry you?']],
        [/\b(?:yes|no)\b/i, ['Why are you so sure?']],
        [/\?$/, ['Why do you ask that?']],
    ],
    swaps: {
        i: 'you',
        me: 'you',
        my: 'your',
        am: 'are',
        you: 'I',
        your: 'my',
        myself: 'yourself',
    },
    fallback: [
        'Please go on.',
        'What does that suggest to you?',
        'I see. Tell me more.',
    ],
};

const HEBREW: Script = {
    greeting: 'שלום. ספרו לי מה מטריד אתכם.',
    rules: [
        [/אני (?:צריך|צריכה) (.+)/, ['למה צריך $1?', 'האם $1 באמת יעזור?']],
        [
            /אני (?:מרגיש|מרגישה) (.+)/,
            ['מה גורם לתחושה הזו, $1?', 'מתי עוד הופיעה התחושה $1?'],
        ],
        [/אני לא (?:יכול|יכולה) (.+)/, ['מה היה קורה אילו היה אפשר $1?']],
        [/אני (.+)/, ['ממתי זה כך, $1?', 'ואיך זה להיות $1?']],
        [/(אמא|אבא|אחות|אחי|משפחה)/, ['ספרו לי עוד על המשפחה.']],
        [/כי /, ['זו הסיבה האמיתית?']],
        [/מחשב|מכונה/, ['האם מחשבים מדאיגים אתכם?']],
        [/^(?:כן|לא)(?:$|[ ,.])/, ['מאיפה הביטחון הזה?']],
        [/\?$/, ['למה השאלה הזו חשובה לכם?']],
    ],
    swaps: { שלי: 'שלך', אותי: 'אותך', לי: 'לך', שלך: 'שלי' },
    fallback: [
        'המשיכו, בבקשה.',
        'מה זה אומר לדעתכם?',
        'אני מבינה. ספרו לי עוד.',
    ],
};

const reply = (script: Script, input: string, turn: number) => {
    const text = input.trim();
    for (const [pattern, answers] of script.rules) {
        const match = text.match(pattern);
        if (!match) continue;
        const captured = (match[1] ?? '')
            .replace(/[.!?]+$/, '')
            .split(/\s+/)
            .map((word) => script.swaps[word.toLowerCase()] ?? word)
            .join(' ');
        return {
            text: answers[turn % answers.length].replace('$1', () => captured),
            rule: pattern.source,
        };
    }
    return { text: script.fallback[turn % script.fallback.length], rule: null };
};

interface Message {
    from: 'eliza' | 'reader';
    text: string;
}

const ElizaChat = () => {
    const { l, language } = useLocalized();
    const script = language === Language.Hebrew ? HEBREW : ENGLISH;
    const [messages, setMessages] = useState<Message[]>([]);
    const [draft, setDraft] = useState('');
    const [lastRule, setLastRule] = useState<string | null>();

    const send = (event: FormEvent) => {
        event.preventDefault();
        if (!draft.trim()) return;
        const answer = reply(script, draft, messages.length / 2);
        setMessages([
            ...messages,
            { from: 'reader', text: draft },
            { from: 'eliza', text: answer.text },
        ]);
        setLastRule(answer.rule);
        setDraft('');
    };

    return (
        <Frame
            title={l('Talk to a tiny ELIZA', 'שיחה עם ELIZA זעירה')}
            hint={l(
                'Try "I feel tired" or "I need a holiday", then something it has no rule for.',
                'נסו "אני מרגיש עייף" או "אני צריכה חופשה", ואז משהו שאין לה כלל עבורו.'
            )}
        >
            <div
                className="mb-3 max-h-72 space-y-2 overflow-y-auto"
                role="log"
                tabIndex={0}
                aria-label={l('Conversation', 'שיחה')}
            >
                {[
                    { from: 'eliza', text: script.greeting } as Message,
                    ...messages,
                ].map((message, i) => (
                    <p
                        key={i}
                        className={`w-fit max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                            message.from === 'reader'
                                ? 'ms-auto bg-blue-600 text-white'
                                : 'bg-gray-100 dark:bg-gray-700'
                        }`}
                    >
                        {message.text}
                    </p>
                ))}
            </div>
            <form onSubmit={send} className="flex gap-2">
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    aria-label={l('Your message', 'ההודעה שלכם')}
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-transparent px-3 py-1.5 text-sm dark:border-gray-600"
                />
                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                    {l('Send', 'שליחה')}
                </button>
                <Button
                    onClick={() => {
                        setMessages([]);
                        setLastRule(undefined);
                    }}
                >
                    {l('Reset', 'איפוס')}
                </Button>
            </form>
            {lastRule !== undefined && (
                <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
                    {lastRule === null ? (
                        l(
                            'Behind the curtain: no rule matched, so it used a stock phrase.',
                            'מאחורי הקלעים: שום כלל לא התאים, אז נשלף משפט מוכן.'
                        )
                    ) : (
                        <>
                            {l(
                                'Behind the curtain, the pattern that matched:',
                                'מאחורי הקלעים, התבנית שהתאימה:'
                            )}{' '}
                            <code dir="ltr" className="break-all">
                                {lastRule}
                            </code>
                        </>
                    )}
                </p>
            )}
        </Frame>
    );
};

export default ElizaChat;
