import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { routeTokens } from '../moe';
import { Bar, Frame, Slider, Stat } from './kit';

const EXPERTS = 8;

const MoeRouter = () => {
    const { l } = useLocalized();
    const [active, setActive] = useState(2);
    const [favour, setFavour] = useState(0.2);
    const tokens = l(
        'The chef adds two spoons of salt , then stirs slowly',
        'הטבח מוסיף שתי כפות מלח , ואז מערבב לאט מאוד את המרק'
    ).split(' ');
    const chosen = routeTokens(tokens.length, EXPERTS, active, favour, 5);
    // The load is measured on many more tokens than are shown.
    const many = routeTokens(2000, EXPERTS, active, favour, 5).flat();
    const loads = Array.from(
        { length: EXPERTS },
        (_, e) => many.filter((x) => x === e).length / 2000
    );

    return (
        <Frame
            title={l('Who works on which token?', 'מי עובד על איזה טוקן?')}
            hint={l(
                'Eight toy experts. The router picks the best for each token.',
                'שמונה מומחים לדוגמה. הנתב בוחר את הטובים ביותר לכל טוקן.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l(
                        'Active experts per token',
                        'מומחים פעילים לכל טוקן'
                    )}
                    value={active}
                    min={1}
                    max={EXPERTS}
                    onChange={setActive}
                />
                <Slider
                    label={l(
                        'Router prefers the first ones',
                        'הנתב מעדיף את הראשונים'
                    )}
                    value={favour}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(v) => percent(v)}
                    onChange={setFavour}
                />
            </div>
            <div className="mb-5 space-y-1">
                {tokens.map((token, i) => (
                    <div key={i} className="flex items-center gap-1">
                        <span className="w-20 shrink-0 truncate text-sm">
                            <bdi>{token}</bdi>
                        </span>
                        {Array.from({ length: EXPERTS }, (_, e) => (
                            <span
                                key={e}
                                className={`h-5 flex-1 rounded-sm ${chosen[i].includes(e) ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'}`}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l(
                    'Share of tokens that each expert processes',
                    'חלק הטוקנים שכל מומחה מעבד'
                )}
            </p>
            <div className="mb-4 space-y-1">
                {loads.map((load, e) => (
                    <Bar
                        key={e}
                        label={`${l('Expert', 'מומחה')} ${e + 1}`}
                        fraction={load}
                        value={percent(load)}
                    />
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Calculated per token', 'מחושב לכל טוקן')}
                    value={percent(active / EXPERTS)}
                />
                <Stat
                    label={l(
                        'Busiest expert against the average',
                        'המומחה העמוס ביותר ביחס לממוצע'
                    )}
                    value={`×${((Math.max(...loads) * EXPERTS) / active).toFixed(1)}`}
                />
            </div>
        </Frame>
    );
};

export default MoeRouter;
