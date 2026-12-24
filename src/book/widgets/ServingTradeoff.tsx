import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider, Stat } from './kit';

/** Toy machine: 5 ms to fetch the weights, 0.08 ms to calculate per user. */
const FETCH = 5;
const CALCULATE = 0.08;
const PRICE_PER_HOUR = 3;

const ServingTradeoff = () => {
    const { l } = useLocalized();
    const [power, setPower] = useState(0);
    const users = 2 ** power;
    // Fetching and calculating overlap, so the slower one sets the pace.
    const step = Math.max(FETCH, users * CALCULATE) + 0.2;
    const each = 1000 / step;
    const all = each * users;
    const price = (PRICE_PER_HOUR / 3600 / all) * 1e6;

    return (
        <Frame
            title={l('How many at the same time?', 'כמה בו זמנית?')}
            hint={l(
                'A toy machine that costs 3 dollars an hour.',
                'מכונה לדוגמה שעולה 3 דולר לשעה.'
            )}
        >
            <Slider
                label={l('Users served together', 'משתמשים שמקבלים שירות יחד')}
                value={power}
                min={0}
                max={9}
                format={() => String(users)}
                onChange={setPower}
            />
            <div className="my-4 space-y-2">
                <Bar
                    label={l('Calculator busy', 'המעבד עסוק')}
                    fraction={Math.min(1, (users * CALCULATE) / FETCH)}
                    value={percent(Math.min(1, (users * CALCULATE) / FETCH))}
                />
            </div>
            <div
                className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                aria-live="polite"
            >
                <Stat
                    label={l(
                        'Tokens per second, each user',
                        'טוקנים לשנייה, לכל משתמש'
                    )}
                    value={each.toFixed(0)}
                />
                <Stat
                    label={l(
                        'Tokens per second, everyone',
                        'טוקנים לשנייה, לכולם'
                    )}
                    value={Math.round(all).toLocaleString('en')}
                />
                <Stat
                    label={l(
                        'Price of a million tokens',
                        'מחיר של מיליון טוקנים'
                    )}
                    value={`$${price.toFixed(2)}`}
                />
            </div>
        </Frame>
    );
};

export default ServingTradeoff;
