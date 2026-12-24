import { useMemo, useState } from 'react';
import { isSolved, searchAll, tryOnce } from '../game24';
import { useLocalized } from '../localized';
import { seededRandom } from '../math';
import { Button, Frame, Slider, Stat } from './kit';

const Game24 = () => {
    const { l } = useLocalized();
    const [numbers, setNumbers] = useState([4, 9, 10, 13]);
    const [attempts, setAttempts] = useState(0);
    const [searched, setSearched] = useState(false);
    const found = useMemo(() => searchAll(numbers), [numbers]);
    const tries = useMemo(() => {
        const random = seededRandom(numbers.reduce((a, b) => a * 14 + b, 1));
        return Array.from({ length: attempts }, () => tryOnce(numbers, random));
    }, [numbers, attempts]);
    const hits = tries.filter((term) => isSolved([term])).length;
    const last = tries.at(-1);

    return (
        <Frame
            title={l('Reach 24', 'להגיע ל-24')}
            hint={l(
                'Use each number exactly once. This demo really calculates.',
                'השתמשו בכל מספר בדיוק פעם אחת. ההדגמה הזו באמת מחשבת.'
            )}
        >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                {numbers.map((number, i) => (
                    <Slider
                        key={i}
                        label={`${l('Number', 'מספר')} ${i + 1}`}
                        value={number}
                        min={1}
                        max={13}
                        onChange={(value) => {
                            setNumbers(
                                numbers.map((n, j) => (i === j ? value : n))
                            );
                            setAttempts(0);
                            setSearched(false);
                        }}
                    />
                ))}
            </div>
            <div className="mb-4 flex flex-wrap gap-2">
                <Button onClick={() => setAttempts(attempts + 1)}>
                    {l('One random path', 'דרך אקראית אחת')}
                </Button>
                <Button onClick={() => setAttempts(attempts + 100)}>
                    {l('100 random paths', '100 דרכים אקראיות')}
                </Button>
                <Button primary onClick={() => setSearched(true)}>
                    {l('Search with stepping back', 'חיפוש עם חזרה לאחור')}
                </Button>
            </div>
            {last && (
                <p className="mb-3 text-sm">
                    {l('Last path', 'הדרך האחרונה')}:{' '}
                    <bdi dir="ltr" className="font-mono">
                        {last.text.slice(1, -1)} ={' '}
                        {Number(last.value.toFixed(2))}
                    </bdi>
                </p>
            )}
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Random paths that hit 24',
                        'דרכים אקראיות שהגיעו ל-24'
                    )}
                    value={`${hits}/${attempts}`}
                />
                <Stat
                    label={l(
                        'Positions looked at in the search',
                        'מצבים שנבדקו בחיפוש'
                    )}
                    value={
                        searched ? found.positions.toLocaleString('en') : '–'
                    }
                />
            </div>
            {searched && (
                <p className="mt-3 font-semibold">
                    {found.solution ? (
                        <bdi dir="ltr" className="font-mono">
                            {found.solution} = 24
                        </bdi>
                    ) : (
                        l(
                            'There is no solution, and now this is certain.',
                            'אין פתרון, ועכשיו זה ודאי.'
                        )
                    )}
                </p>
            )}
        </Frame>
    );
};

export default Game24;
