import type { ReactNode } from 'react';
import katex from 'katex';
import { Link } from 'react-router';

const TOKEN =
    /(`[^`]+`|\$[^$\s](?:[^$]*[^$\s])?\$|\*\*.+?\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/;

export const renderTex = (tex: string, displayMode: boolean) =>
    katex.renderToString(tex, { displayMode, throwOnError: false });

const renderInline = (text: string): ReactNode[] =>
    text.split(TOKEN).map((part, index) => {
        if (index % 2 === 0) return part;
        if (part.startsWith('`')) {
            return (
                <code key={index} dir="ltr">
                    {part.slice(1, -1)}
                </code>
            );
        }
        if (part.startsWith('$')) {
            return (
                <span
                    key={index}
                    dir="ltr"
                    className="inline-block max-w-full"
                    dangerouslySetInnerHTML={{
                        __html: renderTex(part.slice(1, -1), false),
                    }}
                />
            );
        }
        if (part.startsWith('**')) {
            return (
                <strong key={index}>{renderInline(part.slice(2, -2))}</strong>
            );
        }
        if (part.startsWith('*')) {
            return <em key={index}>{renderInline(part.slice(1, -1))}</em>;
        }
        const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
        return href.startsWith('/') ? (
            <Link key={index} to={href}>
                {renderInline(label)}
            </Link>
        ) : (
            <a key={index} href={href} target="_blank" rel="noreferrer">
                {renderInline(label)}
            </a>
        );
    });

/** Renders bold, italic, code, links and $math$ inside a line of book text. */
const InlineText = ({ text }: { text: string }) => <>{renderInline(text)}</>;

export default InlineText;
