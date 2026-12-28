import { useState } from 'react';
import { FACT_LAYERS, runFact } from '../interpretability';
import { useLocalized } from '../localized';
import { Frame } from './kit';

const CITIES = { 'Eiffel Tower': 'Paris', Colosseum: 'Rome' };
const PLACES = ['The', 'Colosseum', 'is', 'in'];
const SOURCE = runFact('Eiffel Tower', CITIES).saved;

const PatchingGrid = () => {
    const { l } = useLocalized();
    const [tried, setTried] = useState<Record<string, string>>({});
    const [last, setLast] = useState<string>();

    const swap = (layer: number, place: number) => {
        const { answer = '?' } = runFact('Colosseum', CITIES, {
            layer,
            place,
            state: SOURCE[layer][place],
        });
        setTried({ ...tried, [`${layer}-${place}`]: answer });
        setLast(answer);
    };

    return (
        <Frame
            title={l('Where is the fact?', 'איפה נמצאת העובדה?')}
            hint={l(
                'A hand-built toy model. Click a cell to insert the vector from the text about the Eiffel Tower there.',
                'מודל צעצוע שנבנה ביד. לחצו על תא כדי להכניס לשם את הווקטור מהטקסט על מגדל אייפל.'
            )}
        >
            <div className="overflow-x-auto" dir="ltr">
                <table className="w-full table-fixed text-center text-sm">
                    <thead>
                        <tr>
                            <th className="w-12 text-xs font-normal">
                                {l('Layer', 'שכבה')}
                            </th>
                            {PLACES.map((word) => (
                                <th key={word} className="p-1 text-xs">
                                    {word}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: FACT_LAYERS }, (_, i) => {
                            const layer = FACT_LAYERS - 1 - i;
                            return (
                                <tr key={layer}>
                                    <th className="font-mono text-xs">
                                        {layer + 1}
                                    </th>
                                    {PLACES.map((word, place) => {
                                        const answer =
                                            tried[`${layer}-${place}`];
                                        return (
                                            <td key={word} className="p-0.5">
                                                <button
                                                    type="button"
                                                    aria-label={`${l('Layer', 'שכבה')} ${layer + 1}, ${word}`}
                                                    onClick={() =>
                                                        swap(layer, place)
                                                    }
                                                    className={`h-9 w-full rounded text-xs ${
                                                        answer === 'Paris'
                                                            ? 'bg-amber-300 font-semibold text-amber-950'
                                                            : answer
                                                              ? 'bg-gray-200 dark:bg-gray-600'
                                                              : 'border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700'
                                                    }`}
                                                >
                                                    {answer ?? '·'}
                                                </button>
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <p className="mt-4 text-sm" aria-live="polite">
                {last === undefined
                    ? l(
                          'Without swapping, the model answers "Rome".',
                          'בלי החלפה, המודל עונה "Rome".'
                      )
                    : last === 'Paris'
                      ? l(
                            'The answer is now "Paris". The decisive information was here.',
                            'התשובה היא עכשיו "Paris". המידע המכריע היה כאן.'
                        )
                      : l(
                            'The answer is still "Rome". At this point nothing decisive was here.',
                            'התשובה היא עדיין "Rome". בשלב הזה לא היה כאן שום דבר מכריע.'
                        )}
            </p>
        </Frame>
    );
};

export default PatchingGrid;
