import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Choice, Frame } from './kit';

type Place = 'coat' | 'kitchen' | 'car' | 'desk';
/** The agent's own guess where keys usually are. */
const ORDER: Place[] = ['coat', 'kitchen', 'desk', 'car'];

const KeyHunt = () => {
    const { l } = useLocalized();
    const [hidden, setHidden] = useState<Place>('desk');
    const [step, setStep] = useState(0);
    const names: Record<Place, string> = {
        coat: l('coat pocket', 'כיס המעיל'),
        kitchen: l('kitchen', 'מטבח'),
        desk: l('desk', 'שולחן'),
        car: l('car', 'מכונית'),
    };
    const rounds = ORDER.slice(0, ORDER.indexOf(hidden) + 1);
    const log = rounds.flatMap((place, i) => {
        const locked = place === 'desk';
        const think = i
            ? l(
                  `Not there. The next likely place: ${names[place]}.`,
                  `לא שם. המקום הסביר הבא: ${names[place]}.`
              )
            : l(
                  `Keys are often in the ${names[place]}. I will start there.`,
                  `מפתחות נמצאים לעיתים קרובות ב${names[place]}. אתחיל שם.`
              );
        const found = place === hidden;
        const look = [
            { kind: 'act', text: `look("${place}")` },
            {
                kind: 'observe',
                text: found
                    ? l('A bunch of keys!', 'צרור מפתחות!')
                    : l('No keys here.', 'אין כאן מפתחות.'),
            },
        ];
        return [
            { kind: 'think', text: think },
            ...(locked
                ? [
                      { kind: 'act', text: 'look("desk")' },
                      {
                          kind: 'observe',
                          text: l(
                              'Error: the drawer is closed.',
                              'שגיאה: המגירה סגורה.'
                          ),
                      },
                      {
                          kind: 'think',
                          text: l(
                              'I have to open it first.',
                              'צריך לפתוח אותה קודם.'
                          ),
                      },
                      { kind: 'act', text: 'open("desk")' },
                      {
                          kind: 'observe',
                          text: l('The drawer is open.', 'המגירה פתוחה.'),
                      },
                  ]
                : []),
            ...look,
        ];
    });
    log.push({
        kind: 'think',
        text: l(
            `Done. The keys were here: ${names[hidden]}.`,
            `סיימתי. המפתחות היו כאן: ${names[hidden]}.`
        ),
    });
    const labels: Record<string, [string, string]> = {
        think: [l('Think', 'חשיבה'), 'border-blue-500'],
        act: [l('Act', 'פעולה'), 'border-purple-500'],
        observe: [l('Observe', 'התבוננות'), 'border-amber-500'],
    };

    return (
        <Frame
            title={l('Where are the keys?', 'איפה המפתחות?')}
            hint={l(
                'You hide them. The agent does not know where, and has to search.',
                'אתם מחביאים אותם. הסוכן לא יודע איפה, וצריך לחפש.'
            )}
        >
            <Choice
                label={l('Hiding place', 'מקום מחבוא')}
                value={hidden}
                onChange={(place) => {
                    setHidden(place);
                    setStep(0);
                }}
                options={ORDER.map((value) => ({ value, label: names[value] }))}
            />
            <ol className="my-4 space-y-1.5" aria-live="polite">
                {log.slice(0, step + 1).map(({ kind, text }, i) => (
                    <li
                        key={i}
                        className={`flex gap-3 rounded border-s-4 bg-gray-50 px-3 py-1.5 text-sm dark:bg-gray-900/40 ${labels[kind][1]}`}
                    >
                        <strong className="w-20 shrink-0">
                            {labels[kind][0]}
                        </strong>
                        {kind === 'act' ? (
                            <code dir="ltr">{text}</code>
                        ) : (
                            <span>{text}</span>
                        )}
                    </li>
                ))}
            </ol>
            <div className="flex gap-2">
                <Button
                    primary
                    disabled={step >= log.length - 1}
                    onClick={() => setStep(step + 1)}
                >
                    {l('Next step', 'הצעד הבא')}
                </Button>
                <Button onClick={() => setStep(log.length - 1)}>
                    {l('To the end', 'עד הסוף')}
                </Button>
                <Button onClick={() => setStep(0)}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
        </Frame>
    );
};

export default KeyHunt;
