import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { mixTones, spectrum } from '../multimodal';
import { Frame, Slider } from './kit';

const FREQUENCIES = [2, 7, 15];
const HIGHEST = 20;
const SAMPLES = 240;

const SoundMixer = () => {
    const { l } = useLocalized();
    const [loudness, setLoudness] = useState([1, 0.5, 0.3]);
    const wave = mixTones(
        FREQUENCIES.map((f, i) => [f, loudness[i]]),
        SAMPLES
    );
    const pitches = spectrum(wave, HIGHEST);
    const names = [
        l('Low tone', 'צליל נמוך'),
        l('Middle tone', 'צליל בינוני'),
        l('High tone', 'צליל גבוה'),
    ];
    const points = wave
        .map((v, i) => `${(i / (SAMPLES - 1)) * 300},${50 - v * 15}`)
        .join(' ');

    return (
        <Frame
            title={l('Mix a sound and take it apart', 'לערבב צליל ולפרק אותו')}
            hint={l(
                'The lower picture is calculated only from the wave, not from the sliders.',
                'התמונה התחתונה מחושבת רק מהגל, לא מהמחוונים.'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-3">
                {names.map((name, i) => (
                    <Slider
                        key={name}
                        label={name}
                        value={loudness[i]}
                        min={0}
                        max={1}
                        step={0.1}
                        format={(v) => percent(v)}
                        onChange={(value) =>
                            setLoudness(
                                loudness.map((old, j) =>
                                    j === i ? value : old
                                )
                            )
                        }
                    />
                ))}
            </div>
            <p className="mb-1 text-sm font-semibold">{l('The wave', 'הגל')}</p>
            <svg
                viewBox="0 0 300 100"
                className="mb-4 w-full rounded bg-gray-50 dark:bg-gray-900/40"
                role="img"
                aria-label={l('The mixed wave', 'הגל המעורבב')}
            >
                <polyline
                    points={points}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1.5"
                />
            </svg>
            <p className="mb-1 text-sm font-semibold">
                {l('Its pitches, from low to high', 'הצלילים שבו, מנמוך לגבוה')}
            </p>
            <div
                dir="ltr"
                className="flex h-24 items-end gap-1 rounded bg-gray-50 p-2 dark:bg-gray-900/40"
                role="img"
                aria-label={l('Loudness of each pitch', 'העוצמה של כל צליל')}
            >
                {pitches.map((value, i) => (
                    <div
                        key={i}
                        className="flex-1 rounded-t bg-amber-500"
                        style={{ height: `${Math.max(2, value * 100)}%` }}
                    />
                ))}
            </div>
            <p className="mt-3 text-sm">
                {l(
                    'In the wave everything runs together. In the lower picture, you can see at once which tones are in it. A spectrogram places many such pictures side by side.',
                    'בגל הכול מעורבב. בתמונה התחתונה רואים מיד אילו צלילים יש בו. ספקטרוגרמה מציבה הרבה תמונות כאלה זו לצד זו.'
                )}
            </p>
        </Frame>
    );
};

export default SoundMixer;
