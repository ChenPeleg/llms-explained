import { Suspense } from 'react';
import InlineText, { renderTex } from './InlineText';
import type { Block, CalloutKind } from './parseMarkdown';
import Quiz from './Quiz';
import Steps from './Steps';
import { widgets } from './widgets';

const CALLOUTS: Record<CalloutKind, { icon: string; className: string }> = {
    note: {
        icon: 'ℹ️',
        className:
            'border-blue-200 bg-blue-50 dark:border-blue-900/50 dark:bg-blue-900/10',
    },
    tip: {
        icon: '💡',
        className:
            'border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-900/10',
    },
    warning: {
        icon: '⚠️',
        className:
            'border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-900/10',
    },
    key: {
        icon: '🔑',
        className:
            'border-indigo-200 bg-indigo-50 dark:border-indigo-900/50 dark:bg-indigo-900/10',
    },
};

const Widget = ({ name }: { name: string }) => {
    const Component = widgets[name];
    return (
        <div className="not-prose my-6">
            <Suspense
                fallback={
                    <div className="h-48 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />
                }
            >
                <Component />
            </Suspense>
        </div>
    );
};

const BlockView = ({ block }: { block: Block }) => {
    switch (block.type) {
        case 'heading': {
            const Tag = block.level === 2 ? 'h2' : 'h3';
            return (
                <Tag id={block.id} className="scroll-mt-20">
                    <InlineText text={block.text} />
                </Tag>
            );
        }
        case 'paragraph':
            return (
                <p>
                    <InlineText text={block.text} />
                </p>
            );
        case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul';
            return (
                <Tag>
                    {block.items.map((item, index) => (
                        <li key={index}>
                            <InlineText text={item} />
                        </li>
                    ))}
                </Tag>
            );
        }
        case 'table':
            return (
                <div className="overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                {block.head.map((cell, index) => (
                                    <th key={index} className="text-start">
                                        <InlineText text={cell} />
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {block.rows.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {row.map((cell, index) => (
                                        <td key={index}>
                                            <InlineText text={cell} />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case 'code':
            return (
                <pre dir="ltr" className="text-left" tabIndex={0}>
                    <code>{block.code}</code>
                </pre>
            );
        case 'math':
            return (
                <div
                    dir="ltr"
                    className="my-4 overflow-x-auto overflow-y-hidden"
                    dangerouslySetInnerHTML={{
                        __html: renderTex(block.tex, true),
                    }}
                />
            );
        case 'quote':
            return (
                <blockquote>
                    <InlineText text={block.text} />
                </blockquote>
            );
        case 'callout': {
            const { icon, className } = CALLOUTS[block.kind];
            return (
                <aside
                    className={`my-6 rounded-xl border px-5 py-4 [&>:last-child]:mb-0 ${className}`}
                >
                    <p className="mt-0 mb-2 font-semibold">
                        <span aria-hidden="true">{icon}</span>{' '}
                        <InlineText text={block.title} />
                    </p>
                    <BookContent blocks={block.blocks} />
                </aside>
            );
        }
        case 'details':
            return (
                <details className="my-6 rounded-xl border border-gray-200 bg-white px-5 py-3 dark:border-gray-700 dark:bg-gray-800">
                    <summary className="cursor-pointer font-semibold">
                        <InlineText text={block.title} />
                    </summary>
                    <BookContent blocks={block.blocks} />
                </details>
            );
        case 'steps':
            return (
                <Steps
                    steps={block.steps.map((step) => ({
                        title: step.title,
                        content: <BookContent blocks={step.blocks} />,
                    }))}
                />
            );
        case 'quiz':
            return (
                <Quiz
                    question={block.question}
                    options={block.options}
                    explanation={block.explanation}
                />
            );
        case 'widget':
            return <Widget name={block.name} />;
    }
};

const BookContent = ({ blocks }: { blocks: Block[] }) => (
    <>
        {blocks.map((block, index) => (
            <BlockView key={index} block={block} />
        ))}
    </>
);

export default BookContent;
