/** `seats[seat][step]` is the request that writes there, or null. */
export type Schedule = (number | null)[][];

const empty = (seats: number): Schedule =>
    Array.from({ length: seats }, () => []);

/** The next group only starts when the whole group before it is finished. */
export const staticBatching = (lengths: number[], seats: number): Schedule => {
    const plan = empty(seats);
    for (let start = 0; start < lengths.length; start += seats) {
        const group = lengths.slice(start, start + seats);
        const duration = Math.max(...group);
        plan.forEach((row, seat) => {
            for (let step = 0; step < duration; step++) {
                row.push(step < (group[seat] ?? 0) ? start + seat : null);
            }
        });
    }
    return plan;
};

/** Every free seat is taken by the next waiting request at once. */
export const continuousBatching = (
    lengths: number[],
    seats: number
): Schedule => {
    const plan = empty(seats);
    lengths.forEach((length, request) => {
        const row = plan.reduce((a, b) => (b.length < a.length ? b : a));
        for (let step = 0; step < length; step++) row.push(request);
    });
    const duration = Math.max(...plan.map((row) => row.length));
    plan.forEach((row) => {
        while (row.length < duration) row.push(null);
    });
    return plan;
};

export const usedShare = (plan: Schedule) =>
    plan.flat().filter((request) => request !== null).length /
    plan.flat().length;
