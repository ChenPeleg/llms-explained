import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

/** Shapes from the models' published configurations. */
const MODELS = {
    'Llama 2 7B': { layers: 32, kvHeads: 32, headSize: 128 },
    'Llama 3 8B': { layers: 32, kvHeads: 8, headSize: 128 },
    'Llama 3 70B': { layers: 80, kvHeads: 8, headSize: 128 },
    'GPT-3 175B': { layers: 96, kvHeads: 96, headSize: 128 },
};
type ModelName = keyof typeof MODELS;

const formatBytes = (bytes: number) => {
    const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB'];
    const power = Math.min(Math.floor(Math.log2(bytes) / 10), units.length - 1);
    const value = bytes / 1024 ** power;
    return `${value.toFixed(value < 10 ? 1 : 0)} ${units[power]}`;
};

const KvCacheCalculator = () => {
    const { l } = useLocalized();
    const [name, setName] = useState<ModelName>('Llama 2 7B');
    const [tokenPower, setTokenPower] = useState(12);
    const [users, setUsers] = useState(1);
    const [bytes, setBytes] = useState(2);
    const model = MODELS[name];
    const tokens = 2 ** tokenPower;
    const perToken = 2 * model.layers * model.kvHeads * model.headSize * bytes;

    return (
        <Frame
            title={l('KV-cache calculator', 'מחשבון KV-cache')}
            hint={l(
                'Exact arithmetic from each model’s published shape. It treats every model as if it accepted any length.',
                'חישוב מדויק לפי המבנה שפורסם לכל מודל. הוא מניח שכל מודל מקבל כל אורך.'
            )}
        >
            <Choice
                label={l('Model', 'מודל')}
                value={name}
                onChange={setName}
                options={(Object.keys(MODELS) as ModelName[]).map((key) => ({
                    value: key,
                    label: key,
                }))}
            />
            <div className="my-4 grid gap-4 sm:grid-cols-3">
                <Slider
                    label={l('Tokens', 'טוקנים')}
                    value={tokenPower}
                    min={8}
                    max={17}
                    format={(p) => (2 ** p).toLocaleString('en')}
                    onChange={setTokenPower}
                />
                <Slider
                    label={l('Conversations at once', 'שיחות במקביל')}
                    value={users}
                    min={1}
                    max={64}
                    onChange={setUsers}
                />
                <div className="text-sm">
                    <p className="mb-1 font-medium">{l('Precision', 'דיוק')}</p>
                    <Choice
                        label={l('Precision', 'דיוק')}
                        value={bytes}
                        onChange={setBytes}
                        options={[
                            { value: 2, label: '16-bit' },
                            { value: 1, label: '8-bit' },
                        ]}
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <Stat
                    label={l('Per token', 'לכל טוקן')}
                    value={formatBytes(perToken)}
                />
                <Stat
                    label={l('Per conversation', 'לכל שיחה')}
                    value={formatBytes(perToken * tokens)}
                />
                <Stat
                    label={l('Total', 'סך הכול')}
                    value={formatBytes(perToken * tokens * users)}
                />
                <Stat
                    label={l(
                        'Tokens processed without a cache',
                        'טוקנים לעיבוד בלי מטמון'
                    )}
                    value={((tokens * (tokens + 1)) / 2).toLocaleString('en')}
                />
                <Stat
                    label={l('With a cache', 'עם מטמון')}
                    value={tokens.toLocaleString('en')}
                />
            </div>
        </Frame>
    );
};

export default KvCacheCalculator;
