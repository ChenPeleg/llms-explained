import { describe, expect, it } from 'vitest';
import { parseMarkdown } from '../../src/book/parseMarkdown';

describe('parseMarkdown', () => {
    it('joins wrapped lines into one paragraph and splits on blank lines', () => {
        expect(parseMarkdown('one\ntwo\n\nthree')).toEqual([
            { type: 'paragraph', text: 'one two' },
            { type: 'paragraph', text: 'three' },
        ]);
    });

    it('gives headings unique ids', () => {
        const ids = parseMarkdown('## A\n### B\n## A').map(
            (block) => block.type === 'heading' && block.id
        );
        expect(new Set(ids).size).toBe(3);
    });

    it('parses a quiz', () => {
        expect(
            parseMarkdown(':::quiz\nWhy?\n- [ ] a\n- [x] b\n> Because.\n:::')
        ).toEqual([
            {
                type: 'quiz',
                question: 'Why?',
                options: [
                    { text: 'a', correct: false },
                    { text: 'b', correct: true },
                ],
                explanation: 'Because.',
            },
        ]);
    });

    it('parses steps with their own blocks', () => {
        const [steps] = parseMarkdown(
            ':::steps\n### One\ntext\n- item\n### Two\nmore\n:::'
        );
        expect(steps).toMatchObject({
            type: 'steps',
            steps: [
                {
                    title: 'One',
                    blocks: [{ type: 'paragraph' }, { type: 'list' }],
                },
                { title: 'Two', blocks: [{ type: 'paragraph' }] },
            ],
        });
    });

    it('keeps code and escaped table pipes as written', () => {
        expect(
            parseMarkdown(
                '```py\n## x\n\n- y\n```\n\n| a |\n|---|\n| p \\| q |'
            )
        ).toEqual([
            { type: 'code', lang: 'py', code: '## x\n\n- y' },
            { type: 'table', head: ['a'], rows: [['p | q']] },
        ]);
    });

    it('rejects unknown and unclosed blocks', () => {
        expect(() => parseMarkdown(':::nope\n:::')).toThrow('nope');
        expect(() => parseMarkdown('```\ncode')).toThrow('Missing closing');
    });
});
