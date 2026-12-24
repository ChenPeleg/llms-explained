import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Choice, Frame, Stat } from './kit';

const BLOCKS = 48;
const LONGEST = 8;
/** Blocks that each waiting conversation really needs. */
const NEEDS = [3, 5, 2, 4, 6, 3, 2, 7, 3, 4, 2, 5, 3, 4, 6, 3, 2, 4, 3, 5];
/** Blocks at the start that are the same for everyone. */
const SHARED = 2;
const COLORS = [
    'bg-blue-600',
    'bg-amber-700',
    'bg-green-700',
    'bg-purple-600',
    'bg-teal-700',
    'bg-rose-600',
];

const PagedMemory = () => {
    const { l } = useLocalized();
    const [mode, setMode] = useState<'reserve' | 'paged' | 'shared'>('reserve');

    const blocks: { owner: number | 'all'; used: boolean }[] = [];
    if (mode === 'shared') {
        for (let i = 0; i < SHARED; i++)
            blocks.push({ owner: 'all', used: true });
    }
    let users = 0;
    for (const need of NEEDS) {
        const own = mode === 'shared' ? need - SHARED : need;
        const taken = mode === 'reserve' ? LONGEST : own;
        if (blocks.length + taken > BLOCKS) break;
        for (let i = 0; i < taken; i++)
            blocks.push({ owner: users, used: i < own });
        users++;
    }
    const used = blocks.filter((block) => block.used).length;

    return (
        <Frame
            title={l('How many conversations fit?', 'כמה שיחות נכנסות?')}
            hint={l(
                '48 blocks of memory. Pale blocks are reserved but empty. Toy numbers.',
                '48 בלוקים של זיכרון. בלוקים בהירים שוריינו אך ריקים. מספרים לדוגמה.'
            )}
        >
            <Choice
                label={l('Method', 'שיטה')}
                value={mode}
                onChange={setMode}
                options={[
                    { value: 'reserve', label: l('Reserve', 'שריון') },
                    { value: 'paged', label: l('Pages', 'דפים') },
                    {
                        value: 'shared',
                        label: l(
                            'Pages, shared beginning',
                            'דפים, התחלה משותפת'
                        ),
                    },
                ]}
            />
            <div className="my-4 grid grid-cols-8 gap-1 sm:grid-cols-12">
                {Array.from({ length: BLOCKS }, (_, i) => {
                    const block = blocks[i];
                    const color = !block
                        ? 'bg-gray-200 dark:bg-gray-700'
                        : block.owner === 'all'
                          ? 'bg-gray-900 dark:bg-gray-100 dark:text-gray-900'
                          : COLORS[block.owner % COLORS.length];
                    return (
                        <span
                            key={i}
                            className={`h-8 rounded text-center text-xs leading-8 text-white ${color} ${block && !block.used ? 'opacity-25' : ''}`}
                        >
                            {block?.used &&
                                (block.owner === 'all' ? '∗' : block.owner + 1)}
                        </span>
                    );
                })}
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l(
                        'Conversations at the same time',
                        'שיחות בו זמנית'
                    )}
                    value={String(users)}
                />
                <Stat
                    label={l('Memory really used', 'זיכרון שמנוצל באמת')}
                    value={percent(used / BLOCKS)}
                />
            </div>
        </Frame>
    );
};

export default PagedMemory;
