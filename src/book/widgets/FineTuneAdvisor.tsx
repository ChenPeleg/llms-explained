import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame } from './kit';

type Answer = 'yes' | 'no';

const FineTuneAdvisor = () => {
    const { l } = useLocalized();
    const [answers, setAnswers] = useState<Answer[]>(['no', 'no', 'no', 'no']);
    const questions = [
        l(
            'Have you tried a clear prompt with a few examples?',
            'ניסיתם פרומפט ברור עם כמה דוגמאות?'
        ),
        l(
            'Does the task need facts that are private or change often?',
            'המשימה דורשת עובדות פרטיות או כאלה שמשתנות תכופות?'
        ),
        l(
            'Is the problem a style, a format, or the cost of a large model?',
            'הבעיה היא סגנון, פורמט, או העלות של מודל גדול?'
        ),
        l(
            'Do you have hundreds of good examples and a set of test cases?',
            'יש לכם מאות דוגמאות טובות ואוסף מקרי מבחן?'
        ),
    ];
    const [prompted, facts, style, examples] = answers.map((a) => a === 'yes');
    const advice = !prompted
        ? l(
              'Start with the prompt. It takes minutes and is often enough.',
              'התחילו מהפרומפט. זה לוקח דקות ולעיתים קרובות מספיק.'
          )
        : style && !examples
          ? l(
                'Fine-tuning may help, but first collect examples and test cases.',
                'כוונון עדין עשוי לעזור, אבל קודם אספו דוגמאות ומקרי מבחן.'
            )
          : facts && style
            ? l(
                  'Combine both: retrieval for the facts, fine-tuning for style or cost.',
                  'שלבו בין השניים: אחזור לעובדות, כוונון עדין לסגנון או לעלות.'
              )
            : facts
              ? l(
                    'Use retrieval. Facts belong into the context.',
                    'השתמשו באחזור. עובדות שייכות להקשר.'
                )
              : style
                ? l(
                      'A good case for fine-tuning. Begin with LoRA on a small model.',
                      'מקרה טוב לכוונון עדין. התחילו מ-LoRA על מודל קטן.'
                  )
                : l(
                      'Keep improving the prompt, or try a stronger model.',
                      'המשיכו לשפר את הפרומפט, או נסו מודל חזק יותר.'
                  );

    return (
        <Frame
            title={l('What should I use?', 'במה כדאי להשתמש?')}
            hint={l('A rule of thumb, not a verdict.', 'כלל אצבע, לא פסק דין.')}
        >
            <div className="space-y-4">
                {questions.map((question, i) => (
                    <div key={question}>
                        <p className="mb-1.5 text-sm">{question}</p>
                        <Choice
                            label={question}
                            value={answers[i]}
                            onChange={(value) =>
                                setAnswers(
                                    answers.map((old, j) =>
                                        i === j ? value : old
                                    )
                                )
                            }
                            options={[
                                { value: 'yes', label: l('Yes', 'כן') },
                                { value: 'no', label: l('No', 'לא') },
                            ]}
                        />
                    </div>
                ))}
            </div>
            <p
                className="mt-4 rounded-lg bg-blue-50 p-3 font-medium text-blue-950 dark:bg-blue-950 dark:text-blue-100"
                aria-live="polite"
            >
                {advice}
            </p>
        </Frame>
    );
};

export default FineTuneAdvisor;
