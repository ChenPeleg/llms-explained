import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Frame, Slider, Stat } from './kit';

const START_YEAR = 2024;
const START_TOKENS = 15;

const DataStock = () => {
    const { l } = useLocalized();
    const [stock, setStock] = useState(300);
    const [growth, setGrowth] = useState(2);
    const [repeats, setRepeats] = useState(1);
    const available = stock * repeats;
    const years = Array.from({ length: 11 }, (_, i) => ({
        year: START_YEAR + i,
        need: START_TOKENS * growth ** i,
    }));
    const end =
        START_YEAR + Math.log(available / START_TOKENS) / Math.log(growth);

    return (
        <Frame
            title={l('How long will the text last?', 'לכמה זמן יספיק הטקסט?')}
            hint={l(
                'Trillions of tokens, starting from 15 trillion in 2024. An extrapolation, not a forecast.',
                'טריליוני טוקנים, החל מ-15 טריליון ב-2024. זו המשכה של מגמה, לא תחזית.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-3">
                <Slider
                    label={l('Stock, in trillions', 'מלאי, בטריליונים')}
                    value={stock}
                    min={100}
                    max={1000}
                    step={50}
                    onChange={setStock}
                />
                <Slider
                    label={l('Growth per year', 'גידול בשנה')}
                    value={growth}
                    min={1.2}
                    max={4}
                    step={0.1}
                    format={(v) => `×${v.toFixed(1)}`}
                    onChange={setGrowth}
                />
                <Slider
                    label={l(
                        'Times each text is read',
                        'כמה פעמים קוראים כל טקסט'
                    )}
                    value={repeats}
                    min={1}
                    max={4}
                    onChange={setRepeats}
                />
            </div>
            <div className="mb-4 space-y-1.5">
                {years.map(({ year, need }) => (
                    <Bar
                        key={year}
                        label={String(year)}
                        fraction={Math.min(1, need / available)}
                        value={Math.round(need).toLocaleString('en')}
                        muted={need > available}
                    />
                ))}
            </div>
            <div aria-live="polite">
                <Stat
                    label={l(
                        'The need exceeds the stock in',
                        'הצורך עובר את המלאי בשנת'
                    )}
                    value={end > 2100 ? '2100+' : String(Math.ceil(end))}
                />
            </div>
        </Frame>
    );
};

export default DataStock;
