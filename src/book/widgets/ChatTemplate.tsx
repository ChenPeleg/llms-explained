import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

type Role = 'system' | 'user' | 'assistant';

const FORMATS = {
    chatml: {
        name: 'ChatML',
        begin: '',
        open: (role: Role) => [`<|im_start|>`, `${role}\n`],
        close: '<|im_end|>',
        after: '\n',
    },
    llama: {
        name: 'Llama 3',
        begin: '<|begin_of_text|>',
        open: (role: Role) => [
            `<|start_header_id|>`,
            role,
            `<|end_header_id|>`,
            '\n\n',
        ],
        close: '<|eot_id|>',
        after: '',
    },
};

const ChatTemplate = () => {
    const { l } = useLocalized();
    const [format, setFormat] = useState<keyof typeof FORMATS>('chatml');
    const [turns, setTurns] = useState(1);
    const exchange: [Role, string][] = [
        ['system', l('You are a helpful assistant.', 'אתה עוזר מועיל.')],
        ['user', l('What is the capital of Peru?', 'מהי בירת פרו?')],
        ['assistant', l('Lima.', 'לימה.')],
        ['user', l('And of Chile?', 'ושל צ׳ילה?')],
        ['assistant', l('Santiago.', 'סנטיאגו.')],
        ['user', l('Which one is larger?', 'איזו מהן גדולה יותר?')],
    ];
    const messages = exchange.slice(0, turns * 2);
    const { begin, open, close, after } = FORMATS[format];
    const parts = [
        begin,
        ...messages.flatMap(([role, text]) => [
            ...open(role),
            text,
            close,
            after,
        ]),
        ...open('assistant'),
    ].filter(Boolean);

    return (
        <Frame
            title={l('What the model really reads', 'מה המודל באמת קורא')}
            hint={l(
                'Special tokens are coloured. Each of them is a single token.',
                'הטוקנים המיוחדים צבועים. כל אחד מהם הוא טוקן יחיד.'
            )}
        >
            <Choice
                label={l('Format', 'פורמט')}
                value={format}
                onChange={setFormat}
                options={(['chatml', 'llama'] as const).map((value) => ({
                    value,
                    label: FORMATS[value].name,
                }))}
            />
            <div className="my-4">
                <Slider
                    label={l('Questions asked so far', 'שאלות שנשאלו עד כה')}
                    value={turns}
                    min={1}
                    max={3}
                    onChange={setTurns}
                />
            </div>
            <pre
                dir="ltr"
                className="mb-4 rounded-lg bg-gray-50 p-3 text-sm break-words whitespace-pre-wrap text-gray-900 dark:bg-gray-900 dark:text-gray-100"
            >
                {parts.map((part, i) =>
                    part.startsWith('<|') ? (
                        <span
                            key={i}
                            className="rounded bg-purple-200 px-0.5 text-purple-950 dark:bg-purple-900 dark:text-purple-100"
                        >
                            {part}
                        </span>
                    ) : (
                        <bdi key={i}>{part}</bdi>
                    )
                )}
                <span aria-hidden="true">▍</span>
            </pre>
            <div aria-live="polite">
                <Stat
                    label={l(
                        'Characters sent for this question',
                        'תווים שנשלחים עבור השאלה הזו'
                    )}
                    value={String(parts.join('').length)}
                />
            </div>
        </Frame>
    );
};

export default ChatTemplate;
