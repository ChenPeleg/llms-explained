import { useState } from 'react';
import { tfidf } from '../classicNlp';
import { useLocalized } from '../localized';
import { Bar, Choice, Frame } from './kit';

const TfidfExplorer = () => {
    const { l } = useLocalized();
    const documents = [
        {
            name: l('Cooking', 'בישול'),
            text: l(
                'Boil the water and add the pasta. The sauce is made of tomatoes, garlic and oil. Stir the sauce and add salt to the pasta.',
                'מרתיחים את המים ומוסיפים את הפסטה. הרוטב עשוי מעגבניות, שום ושמן. מערבבים את הרוטב ומוסיפים מלח אל הפסטה.'
            ),
        },
        {
            name: l('Football', 'כדורגל'),
            text: l(
                'The team scored a goal and the crowd cheered. The goalkeeper stopped the ball and saved the match. It was the best match of the team.',
                'הקבוצה הבקיעה שער והקהל הריע. השוער עצר את הכדור והציל את המשחק. זה היה המשחק הטוב של הקבוצה.'
            ),
        },
        {
            name: l('Space', 'חלל'),
            text: l(
                'The rocket carried the telescope to orbit. The telescope looks at the light of old stars, and the stars tell the story of the universe.',
                'הטיל נשא את הטלסקופ אל המסלול. הטלסקופ מביט אל האור של כוכבים עתיקים, והכוכבים מספרים את הסיפור של היקום.'
            ),
        },
    ];
    const [selected, setSelected] = useState('0');
    const rows = tfidf(
        documents.map(({ text }) => text),
        Number(selected)
    );
    const byCount = [...rows].sort((a, b) => b.count - a.count).slice(0, 6);
    const best = rows.slice(0, 6);

    return (
        <Frame
            title={l(
                'Which words describe a document?',
                'אילו מילים מתארות מסמך?'
            )}
            hint={l(
                'Three tiny documents. Compare plain counting with TF-IDF.',
                'שלושה מסמכים זעירים. השוו בין ספירה פשוטה ל-TF-IDF.'
            )}
        >
            <Choice
                label={l('Document', 'מסמך')}
                value={selected}
                onChange={setSelected}
                options={documents.map(({ name }, i) => ({
                    value: String(i),
                    label: name,
                }))}
            />
            <p className="my-4 rounded-lg bg-gray-50 p-3 dark:bg-gray-900/40">
                {documents[Number(selected)].text}
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1.5">
                    <p className="text-sm font-semibold">
                        {l('Most frequent', 'השכיחות ביותר')}
                    </p>
                    {byCount.map(({ word, count }) => (
                        <Bar
                            key={word}
                            label={word}
                            fraction={count / byCount[0].count}
                            value={String(count)}
                            muted
                        />
                    ))}
                </div>
                <div className="space-y-1.5">
                    <p className="text-sm font-semibold">
                        {l('Highest TF-IDF', 'TF-IDF הגבוה ביותר')}
                    </p>
                    {best.map(({ word, score }) => (
                        <Bar
                            key={word}
                            label={word}
                            fraction={score / best[0].score}
                            value={score.toFixed(2)}
                        />
                    ))}
                </div>
            </div>
        </Frame>
    );
};

export default TfidfExplorer;
