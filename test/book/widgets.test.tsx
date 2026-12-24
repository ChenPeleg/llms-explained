import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Suspense } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { widgets } from '../../src/book/widgets';
import ElizaChat from '../../src/book/widgets/ElizaChat';
import PerceptronTrainer from '../../src/book/widgets/PerceptronTrainer';
import { GlobalStateContextProvider } from '../../src/stores/GlobalState';

const modules = import.meta.glob('../../src/book/widgets/*.tsx');
const show = (element: React.ReactNode) =>
    render(<GlobalStateContextProvider>{element}</GlobalStateContextProvider>);

describe('demos', () => {
    beforeAll(
        () => Promise.all(Object.values(modules).map((load) => load())),
        30_000
    );

    it.each(Object.keys(widgets))('%s renders with a title', async (name) => {
        const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
        const Widget = widgets[name];
        show(
            <Suspense>
                <Widget />
            </Suspense>
        );
        expect(await screen.findByRole('heading', { level: 3 })).toBeTruthy();
        expect(errors).not.toHaveBeenCalled();
        errors.mockRestore();
    });

    it('perceptron learns AND and OR but never XOR', async () => {
        show(<PerceptronTrainer />);
        const trainMany = () =>
            userEvent.click(screen.getByRole('button', { name: '20 מעברים' }));
        for (const problem of ['AND', 'OR']) {
            await userEvent.click(
                screen.getByRole('button', { name: problem })
            );
            await trainMany();
            expect(screen.getByText('4 / 4')).toBeTruthy();
        }
        await userEvent.click(screen.getByRole('button', { name: 'XOR' }));
        await trainMany();
        await trainMany();
        expect(screen.queryByText('4 / 4')).toBeNull();
    });

    it('ELIZA turns a statement into a question', async () => {
        show(<ElizaChat />);
        await userEvent.type(
            screen.getByRole('textbox'),
            'אני צריכה חופשה{enter}'
        );
        expect(screen.getByText('למה צריך חופשה?')).toBeTruthy();
    });
});

it('parameter counter reproduces the published GPT sizes', async () => {
    const { default: ParameterCounter } =
        await import('../../src/book/widgets/ParameterCounter');
    show(<ParameterCounter />);
    expect(screen.getByText('124.4 M')).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'GPT-2 XL' }));
    expect(screen.getByText('1.56 B')).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'GPT-3' }));
    expect(screen.getByText(/^17[45]\.\d+ B$/)).toBeTruthy();
});
