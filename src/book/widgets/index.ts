import { lazy, type ComponentType } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>([
    './*.tsx',
    '!./kit.tsx',
]);

/**
 * Demos usable from Markdown as `:::widget Name`, by file name. Each one is
 * downloaded only by pages that show it.
 */
export const widgets: Record<string, ComponentType> = Object.fromEntries(
    Object.entries(modules).map(([path, load]) => [
        path.slice('./'.length, -'.tsx'.length),
        lazy(load),
    ])
);
