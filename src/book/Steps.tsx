import { useState, type ReactNode } from 'react';
import InlineText from './InlineText';
import { useLocalized } from './localized';

interface StepsProps {
    steps: { title: string; content: ReactNode }[];
}

/** A title without Markdown, for screen readers. */
const plainLabel = (title: string) =>
    title.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`$]/g, '');

/** Walkthrough that reveals one step at a time. */
const Steps = ({ steps }: StepsProps) => {
    const { l } = useLocalized();
    const [current, setCurrent] = useState(0);
    const buttonClass =
        'rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-40 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700';

    return (
        <section className="my-6 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
            <div className="not-prose mb-3 flex gap-1.5">
                {steps.map((step, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => setCurrent(index)}
                        aria-label={`${index + 1}. ${plainLabel(step.title)}`}
                        aria-current={index === current ? 'step' : undefined}
                        className={`h-2 flex-1 rounded-full ${index <= current ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-600'}`}
                    />
                ))}
            </div>
            <div aria-live="polite">
                <p className="mt-0 font-semibold">
                    {current + 1}. <InlineText text={steps[current].title} />
                </p>
                {steps[current].content}
            </div>
            <div className="not-prose mt-4 flex justify-between">
                <button
                    type="button"
                    className={buttonClass}
                    disabled={current === 0}
                    onClick={() => setCurrent(current - 1)}
                >
                    {l('Back', 'הקודם', 'السابق')}
                </button>
                <button
                    type="button"
                    className={buttonClass}
                    disabled={current === steps.length - 1}
                    onClick={() => setCurrent(current + 1)}
                >
                    {l('Next step', 'השלב הבא', 'الخطوة التالية')}
                </button>
            </div>
        </section>
    );
};

export default Steps;
