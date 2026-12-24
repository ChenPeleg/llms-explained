import { useState } from 'react';
import { beamSearch, type TreeNode } from '../beam';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Frame, Slider } from './kit';

const BeamTree = () => {
    const { l } = useLocalized();
    const [width, setWidth] = useState(1);
    const node = (
        word: string,
        probability: number,
        next?: TreeNode[]
    ): TreeNode => ({ word, probability, next });
    const tree = [
        node(l('The', 'הילד'), 0.5, [
            node(l('man', 'הלך'), 0.4, [node(l('was', 'אל'), 0.4)]),
            node(l('day', 'אמר'), 0.35, [node(l('was', 'שלום'), 0.5)]),
            node(l('old', 'ישב'), 0.25, [node(l('man', 'על'), 0.5)]),
        ]),
        node(l('Once', 'פעם'), 0.4, [
            node(l('upon', 'אחת'), 0.9, [node(l('a', 'היה'), 0.95)]),
            node(l('again', 'הוא'), 0.1, [node(l('he', 'היה'), 0.4)]),
        ]),
        node(l('In', 'בבוקר'), 0.1, [
            node(l('the', 'קם'), 0.6, [node(l('morning', 'הילד'), 0.3)]),
            node(l('a', 'אחד'), 0.4, [node(l('house', 'הילד'), 0.3)]),
        ]),
    ];
    const levels = beamSearch(tree, width);
    const survives = (path: number[]) =>
        levels[path.length - 1].some(
            (beam) => beam.path.join() === path.join()
        );
    const winner = levels[levels.length - 1][0];

    const boxes: {
        word: string;
        probability: number;
        total: number;
        path: number[];
        x: number;
        y: number;
        from?: { x: number; y: number };
    }[] = [];
    let row = 0;
    const place = (
        nodes: TreeNode[],
        parent: number[],
        total: number
    ): number[] =>
        nodes.map(({ word, probability, next }, i) => {
            const path = [...parent, i];
            const share = total * probability;
            const x = 20 + parent.length * 165;
            const childYs = next ? place(next, path, share) : [];
            const y = next
                ? (childYs[0] + childYs[childYs.length - 1]) / 2
                : 24 + row++ * 42;
            for (const box of boxes) {
                if (
                    box.path.length === path.length + 1 &&
                    box.path.slice(0, -1).join() === path.join()
                ) {
                    box.from = { x: x + 110, y };
                }
            }
            boxes.push({ word, probability, total: share, path, x, y });
            return y;
        });
    place(tree, [], 1);

    return (
        <Frame
            title={l('Greedy or two beams?', 'חמדני או שתי אלומות?')}
            hint={l(
                'Toy probabilities. Highlighted words are still in the race; each box shows the probability of the word.',
                'הסתברויות לדוגמה. המילים המודגשות עדיין במרוץ, ובכל תיבה מופיעה הסתברות המילה.'
            )}
        >
            <Slider
                label={l('Number of beams', 'מספר האלומות')}
                value={width}
                min={1}
                max={3}
                onChange={setWidth}
            />
            <svg
                viewBox={`0 0 470 ${row * 42 + 6}`}
                className="my-4 w-full"
                role="img"
                aria-label={winner.words.join(' ')}
            >
                {boxes.map(({ path, x, y, from }) =>
                    from ? (
                        <line
                            key={path.join()}
                            x1={from.x}
                            y1={from.y}
                            x2={x}
                            y2={y}
                            strokeWidth={survives(path) ? 2.5 : 1}
                            className={
                                survives(path)
                                    ? 'stroke-blue-500'
                                    : 'stroke-gray-300 dark:stroke-gray-600'
                            }
                        />
                    ) : null
                )}
                {boxes.map(({ word, probability, path, x, y }) => {
                    const alive = survives(path);
                    return (
                        <g key={path.join()}>
                            <rect
                                x={x}
                                y={y - 15}
                                width="110"
                                height="30"
                                rx="7"
                                className={
                                    alive
                                        ? 'fill-blue-600'
                                        : 'fill-gray-100 dark:fill-gray-700'
                                }
                            />
                            <text
                                x={x + 55}
                                y={y + 4.5}
                                textAnchor="middle"
                                className={`text-[13px] ${alive ? 'fill-white font-semibold' : 'fill-gray-600 dark:fill-gray-300'}`}
                            >
                                {word} {percent(probability)}
                            </text>
                        </g>
                    );
                })}
            </svg>
            <p className="text-sm" aria-live="polite">
                {l('Best sentence found', 'המשפט הטוב ביותר שנמצא')}:{' '}
                <strong>
                    <bdi>{winner.words.join(' ')}</bdi>
                </strong>
                , {l('with a total probability of', 'בהסתברות כוללת של')}{' '}
                <strong>{percent(winner.probability, 1)}</strong>.
            </p>
        </Frame>
    );
};

export default BeamTree;
