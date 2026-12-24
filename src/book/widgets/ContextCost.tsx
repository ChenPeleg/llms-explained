import { useState } from 'react';
import { useLocalized } from '../localized';
import { scientific } from '../scaling';
import { Frame, Slider, Stat } from './kit';

/** Llama 3 8B: layers × KV heads × head size × (K and V) × 2 bytes. */
const BYTES_PER_TOKEN = 32 * 8 * 128 * 2 * 2;
const WORDS_PER_PAGE = 500;
const WORDS_PER_TOKEN = 0.75;

const gigabytes = (bytes: number) => {
    const value = bytes / 1e9;
    return `${value.toFixed(value < 10 ? 2 : 0)} GB`;
};

const ContextCost = () => {
    const { l } = useLocalized();
    const [power, setPower] = useState(12);
    const [window, setWindow] = useState(12);
    const tokens = 2 ** power;
    const limit = 2 ** window;
    const full = (tokens * (tokens + 1)) / 2;
    const sliding =
        tokens <= limit
            ? full
            : (limit * (limit + 1)) / 2 + (tokens - limit) * limit;

    return (
        <Frame
            title={l('What does a long text cost?', 'כמה עולה טקסט ארוך?')}
            hint={l(
                'Memory for a model the size of Llama 3 8B, comparisons for a single head.',
                'הזיכרון עבור מודל בגודל Llama 3 8B, ההשוואות עבור ראש יחיד.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l(
                        'Length of the text, in tokens',
                        'אורך הטקסט, בטוקנים'
                    )}
                    value={power}
                    min={8}
                    max={21}
                    format={(v) => (2 ** v).toLocaleString('en')}
                    onChange={setPower}
                />
                <Slider
                    label={l('Size of the sliding window', 'גודל החלון הנע')}
                    value={window}
                    min={8}
                    max={16}
                    format={(v) => (2 ** v).toLocaleString('en')}
                    onChange={setWindow}
                />
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'That is about this many pages',
                        'זה בערך כל כך הרבה עמודים'
                    )}
                    value={Math.max(
                        1,
                        Math.round((tokens * WORDS_PER_TOKEN) / WORDS_PER_PAGE)
                    ).toLocaleString('en')}
                />
                <Stat
                    label={l('KV-cache', 'KV-cache')}
                    value={gigabytes(tokens * BYTES_PER_TOKEN)}
                />
                <Stat
                    label={l('Comparisons, full attention', 'השוואות, קשב מלא')}
                    value={scientific(full)}
                />
                <Stat
                    label={l('Comparisons, sliding window', 'השוואות, חלון נע')}
                    value={scientific(sliding)}
                />
            </div>
        </Frame>
    );
};

export default ContextCost;
