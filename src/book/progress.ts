import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'book-progress';
const listeners = new Set<() => void>();

interface Progress {
    read: string[];
    last: string | null;
}

const load = (): Progress => {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
        if (Array.isArray(stored?.read)) {
            return { read: stored.read, last: stored.last ?? null };
        }
    } catch {
        // Storage can be blocked or hold something unreadable: start fresh.
    }
    return { read: [], last: null };
};

let progress = load();

const update = (next: Progress) => {
    progress = next;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
        // Progress then lasts only for this visit.
    }
    listeners.forEach((listener) => listener());
};

export const setLastPage = (path: string) => {
    if (progress.last !== path) update({ ...progress, last: path });
};

export const setPageRead = (path: string, isRead: boolean) => {
    if (progress.read.includes(path) === isRead) return;
    update({
        ...progress,
        read: isRead
            ? [...progress.read, path]
            : progress.read.filter((other) => other !== path),
    });
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
};

export const useProgress = () =>
    useSyncExternalStore(subscribe, () => progress);
