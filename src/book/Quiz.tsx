import { useState } from 'react';
import InlineText from './InlineText';
import { useLocalized } from './localized';
import type { QuizOption } from './parseMarkdown';

interface QuizProps {
    question: string;
    options: QuizOption[];
    explanation: string;
}

/** One multiple-choice question with immediate feedback. */
const Quiz = ({ question, options, explanation }: QuizProps) => {
    const { l } = useLocalized();
    const [chosen, setChosen] = useState<number | null>(null);
    const isCorrect = chosen !== null && options[chosen].correct;

    const optionClass = (index: number) => {
        if (chosen !== index) {
            return 'border-gray-200 bg-white hover:border-blue-400 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-500';
        }
        return options[index].correct
            ? 'border-green-500 bg-green-50 dark:bg-green-900/30'
            : 'border-red-400 bg-red-50 dark:bg-red-900/30';
    };

    return (
        <section className="not-prose my-6 rounded-xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-900/50 dark:bg-violet-900/10">
            <p className="mb-1 text-xs font-semibold tracking-wide text-violet-700 uppercase dark:text-violet-300">
                {l('Check yourself', 'בדקו את עצמכם', 'اختبر نفسك')}
            </p>
            <p className="mb-3 font-medium text-gray-900 dark:text-gray-100">
                <InlineText text={question} />
            </p>
            <div className="space-y-2">
                {options.map((option, index) => (
                    <button
                        key={index}
                        type="button"
                        aria-pressed={chosen === index}
                        onClick={() => setChosen(index)}
                        className={`block w-full rounded-lg border px-4 py-2 text-start text-sm text-gray-800 transition-colors dark:text-gray-200 ${optionClass(index)}`}
                    >
                        <InlineText text={option.text} />
                    </button>
                ))}
            </div>
            <div aria-live="polite">
                {chosen !== null && (
                    <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                        <strong>
                            {isCorrect
                                ? l('Correct.', 'נכון.', 'صحيح.')
                                : l(
                                      'Not quite, try again.',
                                      'לא בדיוק, נסו שוב.',
                                      'ليس تمامًا، حاول مجددًا.'
                                  )}
                        </strong>{' '}
                        {isCorrect && <InlineText text={explanation} />}
                    </p>
                )}
            </div>
        </section>
    );
};

export default Quiz;
