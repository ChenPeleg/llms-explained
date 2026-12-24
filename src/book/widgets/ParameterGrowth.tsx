import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame } from './kit';

/** Published parameter counts, in the order the models appeared. */
const MODELS = [
    { name: 'LeNet-5 (1998)', parameters: 60e3 },
    { name: 'AlexNet (2012)', parameters: 60e6 },
    { name: 'GPT-1 (2018)', parameters: 117e6 },
    { name: 'BERT-L (2018)', parameters: 340e6 },
    { name: 'GPT-2 (2019)', parameters: 1.5e9 },
    { name: 'T5-11B (2019)', parameters: 11e9 },
    { name: 'GPT-3 (2020)', parameters: 175e9 },
    { name: 'PaLM (2022)', parameters: 540e9 },
    { name: 'Llama 3.1 (2024)', parameters: 405e9 },
];
const LARGEST = Math.max(...MODELS.map((model) => model.parameters));
const SCALE_START = 1e4;

const format = (value: number) => {
    const [size, unit] =
        value >= 1e9 ? [1e9, 'B'] : value >= 1e6 ? [1e6, 'M'] : [1e3, 'K'];
    return `${value / size}${unit}`;
};

const ParameterGrowth = () => {
    const { l } = useLocalized();
    const [scale, setScale] = useState<'log' | 'linear'>('linear');

    return (
        <Frame
            title={l('How many parameters?', 'כמה פרמטרים?')}
            hint={l(
                'On a linear scale the early models vanish. On a logarithmic scale each equal step multiplies the size.',
                'בסקאלה ליניארית המודלים המוקדמים נעלמים. בסקאלה לוגריתמית כל צעד שווה מכפיל את הגודל.'
            )}
        >
            <Choice
                label={l('Scale', 'סקאלה')}
                value={scale}
                onChange={setScale}
                options={[
                    { value: 'linear', label: l('Linear', 'ליניארית') },
                    { value: 'log', label: l('Logarithmic', 'לוגריתמית') },
                ]}
            />
            <div className="mt-4 space-y-2" dir="ltr">
                {MODELS.map((model) => (
                    <Bar
                        key={model.name}
                        label={model.name}
                        value={format(model.parameters)}
                        fraction={
                            scale === 'linear'
                                ? model.parameters / LARGEST
                                : Math.log(model.parameters / SCALE_START) /
                                  Math.log(LARGEST / SCALE_START)
                        }
                    />
                ))}
            </div>
            <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
                {l(
                    'K = thousand, M = million, B = billion. Counts are from each model’s publication; many recent companies do not publish theirs.',
                    'K = אלף, M = מיליון, B = מיליארד. המספרים לקוחים מהפרסום של כל מודל; חברות רבות כבר אינן מפרסמות אותם.'
                )}
            </p>
        </Frame>
    );
};

export default ParameterGrowth;
