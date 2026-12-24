import { useState } from 'react';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame } from './kit';

/** Table 2.2 of the GPT-3 paper: billions of tokens and share in training. */
const SOURCES = [
    { name: 'Common Crawl', tokens: 410, share: 60 },
    { name: 'WebText2', tokens: 19, share: 22 },
    { name: 'Books1', tokens: 12, share: 8 },
    { name: 'Books2', tokens: 55, share: 8 },
    { name: 'Wikipedia', tokens: 3, share: 3 },
];
const TRAINED = 300;

const Gpt3Mixture = () => {
    const { l } = useLocalized();
    const [view, setView] = useState<'tokens' | 'share' | 'reads'>('tokens');
    const reads = ({ tokens, share }: (typeof SOURCES)[number]) =>
        ((share / 100) * TRAINED) / tokens;

    return (
        <Frame
            title={l('What GPT-3 read', 'מה GPT-3 קרא')}
            hint={l(
                'Figures from the paper. The shares are rounded there and add up to 101%.',
                'נתונים מהמאמר. האחוזים מעוגלים שם ומסתכמים ל-101%.'
            )}
        >
            <Choice
                label={l('Show', 'הצגה')}
                value={view}
                onChange={setView}
                options={[
                    { value: 'tokens', label: l('Available', 'זמין') },
                    {
                        value: 'share',
                        label: l('Share of training', 'חלק באימון'),
                    },
                    {
                        value: 'reads',
                        label: l('Times read', 'כמה פעמים נקרא'),
                    },
                ]}
            />
            <div className="mt-4 space-y-2" aria-live="polite">
                {SOURCES.map((source) => (
                    <Bar
                        key={source.name}
                        label={source.name}
                        fraction={
                            view === 'tokens'
                                ? source.tokens / 410
                                : view === 'share'
                                  ? source.share / 100
                                  : reads(source) / 4
                        }
                        value={
                            view === 'tokens'
                                ? `${source.tokens}B`
                                : view === 'share'
                                  ? `${source.share}%`
                                  : `×${reads(source).toFixed(1)}`
                        }
                    />
                ))}
            </div>
        </Frame>
    );
};

export default Gpt3Mixture;
