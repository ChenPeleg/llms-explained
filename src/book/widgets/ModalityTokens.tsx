import { useState } from 'react';
import { useLocalized } from '../localized';
import { imageTokens } from '../multimodal';
import { Bar, Choice, Frame, Slider } from './kit';

const PATCH = 16;
const WORDS_PER_MINUTE = 150;
const TOKENS_PER_WORD = 4 / 3;
const SOUND_PER_SECOND = 50;
const VIDEO_SIDE = 224;

const ModalityTokens = () => {
    const { l } = useLocalized();
    const [minutes, setMinutes] = useState(1);
    const [side, setSide] = useState(1024);
    const [frames, setFrames] = useState(1);
    const seconds = minutes * 60;
    const rows = [
        [
            l('Spoken words', 'המילים שנאמרו'),
            minutes * WORDS_PER_MINUTE * TOKENS_PER_WORD,
        ],
        [l('One photo', 'תצלום אחד'), imageTokens(side, side, PATCH)],
        [l('Sound', 'צליל'), seconds * SOUND_PER_SECOND],
        [
            l('Video', 'וידאו'),
            seconds * frames * imageTokens(VIDEO_SIDE, VIDEO_SIDE, PATCH),
        ],
    ] as const;
    const most = Math.max(...rows.map(([, tokens]) => tokens));

    return (
        <Frame
            title={l('What does it cost in tokens?', 'כמה זה עולה בטוקנים?')}
            hint={l(
                'Assumptions: squares of 16 pixels, 50 sound tokens per second, small video frames, 150 spoken words per minute. Many models save by merging squares.',
                'הנחות: ריבועים של 16 פיקסלים, 50 טוקנים של צליל בשנייה, תמונות וידאו קטנות, 150 מילים מדוברות בדקה. מודלים רבים חוסכים על ידי מיזוג ריבועים.'
            )}
        >
            <div className="mb-5 space-y-4">
                <Slider
                    label={l('Length in minutes', 'אורך בדקות')}
                    value={minutes}
                    min={1}
                    max={30}
                    onChange={setMinutes}
                />
                <div>
                    <p className="mb-1 text-sm font-medium">
                        {l(
                            'Width and height of the photo',
                            'רוחב וגובה התצלום'
                        )}
                    </p>
                    <Choice
                        label={l('Size of the photo', 'גודל התצלום')}
                        value={side}
                        onChange={setSide}
                        options={[224, 512, 1024, 2048].map((value) => ({
                            value,
                            label: String(value),
                        }))}
                    />
                </div>
                <div>
                    <p className="mb-1 text-sm font-medium">
                        {l('Video frames per second', 'תמונות וידאו בשנייה')}
                    </p>
                    <Choice
                        label={l('Frames per second', 'תמונות בשנייה')}
                        value={frames}
                        onChange={setFrames}
                        options={[1, 5, 25].map((value) => ({
                            value,
                            label: String(value),
                        }))}
                    />
                </div>
            </div>
            <div className="space-y-2" aria-live="polite">
                {rows.map(([label, tokens]) => (
                    <Bar
                        key={label}
                        label={label}
                        fraction={tokens / most}
                        value={Math.round(tokens).toLocaleString('en')}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default ModalityTokens;
