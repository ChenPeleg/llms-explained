import { useState } from 'react';
import { useLocalized } from '../localized';
import { dot } from '../math';
import { combine, vectorOf } from '../wordVectors';
import { Choice, Frame } from './kit';

const PAIRS = {
    'woman − man': ['woman', 'man'],
    'girl − boy': ['girl', 'boy'],
    'mother − father': ['mother', 'father'],
} as const;
type PairName = keyof typeof PAIRS;

const JOBS = [
    'nurse',
    'receptionist',
    'housekeeper',
    'hairdresser',
    'librarian',
    'dancer',
    'surgeon',
    'teacher',
    'doctor',
    'plumber',
    'lawyer',
    'electrician',
    'carpenter',
    'scientist',
    'programmer',
    'mechanic',
    'engineer',
    'captain',
];
const SCALE = 0.45;

const BiasProbe = () => {
    const { l } = useLocalized();
    const [pair, setPair] = useState<PairName>('woman − man');
    const [female, male] = PAIRS[pair];
    const direction = combine([
        [female, 1],
        [male, -1],
    ]);
    const rows = JOBS.map((job) => ({
        job,
        score: dot(vectorOf(job), direction),
    })).sort((a, b) => b.score - a.score);

    return (
        <Frame
            title={l('Which way does a job lean?', 'לאיזה צד נוטה מקצוע?')}
            hint={l(
                'Cosine between each job and the chosen direction, in real GloVe vectors. Zero means no lean.',
                'קוסינוס בין כל מקצוע לכיוון שנבחר, בווקטורי GloVe אמיתיים. אפס פירושו שאין נטייה.'
            )}
        >
            <Choice
                label={l('Direction', 'כיוון')}
                value={pair}
                onChange={setPair}
                options={(Object.keys(PAIRS) as PairName[]).map((name) => ({
                    value: name,
                    label: name,
                }))}
            />
            <div dir="ltr" className="mt-4 text-sm">
                <div className="mb-2 flex justify-between ps-28 pe-12 text-xs font-semibold">
                    <span>← {male}</span>
                    <span>{female} →</span>
                </div>
                {rows.map(({ job, score }) => {
                    const width =
                        (Math.min(Math.abs(score), SCALE) / SCALE) * 50;
                    return (
                        <div
                            key={job}
                            className="flex items-center gap-2 py-0.5"
                        >
                            <span className="w-26 shrink-0">{job}</span>
                            <div className="relative h-4 flex-1 rounded bg-gray-100 dark:bg-gray-700">
                                <div className="absolute inset-y-0 left-1/2 w-px bg-gray-500" />
                                <div
                                    className={`absolute inset-y-0 ${score < 0 ? 'bg-teal-500' : 'bg-purple-500'}`}
                                    style={{
                                        width: `${width}%`,
                                        left:
                                            score < 0
                                                ? `${50 - width}%`
                                                : '50%',
                                    }}
                                />
                            </div>
                            <span className="w-10 text-end font-mono text-xs">
                                {score.toFixed(2)}
                            </span>
                        </div>
                    );
                })}
            </div>
        </Frame>
    );
};

export default BiasProbe;
