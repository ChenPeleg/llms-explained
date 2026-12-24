/**
 * Parser for the small Markdown dialect the book is written in.
 * See src/content/README.md for the supported syntax.
 */
export type CalloutKind = 'note' | 'tip' | 'warning' | 'key';

export interface QuizOption {
    text: string;
    correct: boolean;
}

export type Block =
    | { type: 'heading'; level: 2 | 3; text: string; id: string }
    | { type: 'paragraph'; text: string }
    | { type: 'list'; ordered: boolean; items: string[] }
    | { type: 'table'; head: string[]; rows: string[][] }
    | { type: 'code'; lang: string; code: string }
    | { type: 'math'; tex: string }
    | { type: 'quote'; text: string }
    | { type: 'callout'; kind: CalloutKind; title: string; blocks: Block[] }
    | { type: 'details'; title: string; blocks: Block[] }
    | { type: 'steps'; steps: { title: string; blocks: Block[] }[] }
    | {
          type: 'quiz';
          question: string;
          options: QuizOption[];
          explanation: string;
      }
    | { type: 'widget'; name: string };

const CALLOUT_KINDS: CalloutKind[] = ['note', 'tip', 'warning', 'key'];
const LIST_ITEM = /^(?:([-*])|\d+\.)\s+(.*)$/;

const splitRow = (line: string) =>
    line
        .trim()
        .replace(/^\||\|$/g, '')
        .split(/(?<!\\)\|/)
        .map((cell) => cell.trim().replace(/\\\|/g, '|'));

const startsBlock = (line: string) =>
    /^(#{2,3}\s|```|\$\$|:::|>|\|)/.test(line) || LIST_ITEM.test(line);

const parseQuiz = (lines: string[]): Block => {
    const question: string[] = [];
    const explanation: string[] = [];
    const options: QuizOption[] = [];
    for (const line of lines) {
        const option = line.match(/^- \[( |x)\]\s+(.*)$/);
        if (option) {
            options.push({ correct: option[1] === 'x', text: option[2] });
        } else if (line.startsWith('>')) {
            explanation.push(line.replace(/^>\s?/, ''));
        } else if (line.trim()) {
            question.push(line.trim());
        }
    }
    return {
        type: 'quiz',
        question: question.join(' '),
        options,
        explanation: explanation.join(' '),
    };
};

const parseSteps = (lines: string[], nextId: () => string): Block => {
    const steps: { title: string; lines: string[] }[] = [];
    for (const line of lines) {
        const title = line.match(/^###\s+(.*)$/);
        if (title) steps.push({ title: title[1], lines: [] });
        else steps.at(-1)?.lines.push(line);
    }
    return {
        type: 'steps',
        steps: steps.map((step) => ({
            title: step.title,
            blocks: parseLines(step.lines, nextId),
        })),
    };
};

const parseContainer = (
    name: string,
    argument: string,
    lines: string[],
    nextId: () => string
): Block => {
    if (name === 'quiz') return parseQuiz(lines);
    if (name === 'steps') return parseSteps(lines, nextId);
    const blocks = parseLines(lines, nextId);
    if (name === 'details') return { type: 'details', title: argument, blocks };
    if (CALLOUT_KINDS.includes(name as CalloutKind)) {
        return {
            type: 'callout',
            kind: name as CalloutKind,
            title: argument,
            blocks,
        };
    }
    throw new Error(`Unknown book block ":::${name}"`);
};

function parseLines(lines: string[], nextId: () => string): Block[] {
    const blocks: Block[] = [];
    let i = 0;

    /** Collects lines after the current one up to `end`, and moves past it. */
    const takeUntil = (end: string) => {
        const start = ++i;
        while (i < lines.length && lines[i].trim() !== end) i++;
        if (i >= lines.length) throw new Error(`Missing closing "${end}"`);
        return lines.slice(start, i++);
    };

    while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) {
            i++;
            continue;
        }
        const heading = line.match(/^(#{2,3})\s+(.*)$/);
        if (heading) {
            blocks.push({
                type: 'heading',
                level: heading[1].length as 2 | 3,
                text: heading[2],
                id: nextId(),
            });
            i++;
        } else if (line.startsWith('```')) {
            const lang = line.slice(3).trim();
            blocks.push({
                type: 'code',
                lang,
                code: takeUntil('```').join('\n'),
            });
        } else if (line.trim() === '$$') {
            blocks.push({ type: 'math', tex: takeUntil('$$').join('\n') });
        } else if (line.startsWith(':::')) {
            const [, name, argument] = line.match(/^:::\s*(\S+)\s*(.*)$/) ?? [];
            if (!name) throw new Error(`Malformed book block "${line}"`);
            if (name === 'widget') {
                blocks.push({ type: 'widget', name: argument.trim() });
                i++;
            } else {
                blocks.push(
                    parseContainer(name, argument, takeUntil(':::'), nextId)
                );
            }
        } else if (line.startsWith('>')) {
            const quote: string[] = [];
            while (i < lines.length && lines[i].startsWith('>')) {
                quote.push(lines[i++].replace(/^>\s?/, ''));
            }
            blocks.push({ type: 'quote', text: quote.join(' ') });
        } else if (line.startsWith('|')) {
            const rows: string[][] = [];
            while (i < lines.length && lines[i].startsWith('|')) {
                rows.push(splitRow(lines[i++]));
            }
            // rows[1] is the |---|---| separator
            blocks.push({ type: 'table', head: rows[0], rows: rows.slice(2) });
        } else if (LIST_ITEM.test(line)) {
            const ordered = !/^[-*]/.test(line);
            const items: string[] = [];
            while (i < lines.length && LIST_ITEM.test(lines[i])) {
                items.push(lines[i++].match(LIST_ITEM)![2]);
            }
            blocks.push({ type: 'list', ordered, items });
        } else {
            const paragraph = [line.trim()];
            i++;
            while (
                i < lines.length &&
                lines[i].trim() &&
                !startsBlock(lines[i])
            ) {
                paragraph.push(lines[i++].trim());
            }
            blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
        }
    }
    return blocks;
}

export const parseMarkdown = (source: string): Block[] => {
    let headings = 0;
    return parseLines(source.split(/\r?\n/), () => `section-${++headings}`);
};
