import { useState } from 'react';
import { useLocalized } from '../localized';
import {
    cheapestModel,
    scientific,
    short,
    tokensToReach,
    trainingCompute,
} from '../scaling';
import { Bar, Frame, Slider, Stat } from './kit';

/** Quality to reach: about that of 30B parameters and 600B tokens. */
const TARGET = 2.03;

const LifetimeCost = () => {
    const { l } = useLocalized();
    const [exponent, setExponent] = useState(11);
    const used = exponent === 11 ? 0 : 10 ** exponent;
    const parameters = cheapestModel(TARGET, used);
    const tokens = tokensToReach(TARGET, parameters)!;
    const training = trainingCompute(parameters, tokens);
    const usage = 2 * parameters * used;

    return (
        <Frame
            title={l(
                'Same quality, lowest total cost',
                'אותה איכות, עלות כוללת מינימלית'
            )}
            hint={l(
                `The quality is fixed at a loss of ${TARGET}. The calculator finds the cheapest model that reaches it.`,
                `האיכות קבועה בהפסד של ${TARGET}. המחשבון מוצא את המודל הזול ביותר שמגיע אליה.`
            )}
        >
            <Slider
                label={l('Tokens processed in use', 'טוקנים שיעובדו בשימוש')}
                value={exponent}
                min={11}
                max={15}
                step={0.1}
                format={(value) => (value === 11 ? '0' : short(10 ** value))}
                onChange={setExponent}
            />
            <div className="my-4 grid grid-cols-3 gap-2" aria-live="polite">
                <Stat
                    label={l('Cheapest size', 'הגודל הזול ביותר')}
                    value={short(parameters)}
                />
                <Stat
                    label={l('Training tokens', 'טוקנים לאימון')}
                    value={short(tokens)}
                />
                <Stat
                    label={l('Tokens per parameter', 'טוקנים לפרמטר')}
                    value={Math.round(tokens / parameters).toLocaleString('en')}
                />
            </div>
            <div className="space-y-2">
                <Bar
                    label={l('Training', 'אימון')}
                    fraction={training / (training + usage)}
                    value={scientific(training)}
                />
                <Bar
                    label={l('Use', 'שימוש')}
                    fraction={usage / (training + usage)}
                    value={usage ? scientific(usage) : '0'}
                />
            </div>
        </Frame>
    );
};

export default LifetimeCost;
