import { expect, it } from 'vitest';
import script from '../../examples/tiny-gpt/gpt.py?raw';

const pages = import.meta.glob<string>('../../src/content/*/project/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
});

it('shows only code that is in the script', () => {
    const code = Object.values(pages).flatMap((source) =>
        [...source.matchAll(/```python\n([\s\S]*?)\n```/g)].map((m) => m[1])
    );
    expect(code.length).toBeGreaterThan(10);
    for (const part of code) expect(script).toContain(part);
});
