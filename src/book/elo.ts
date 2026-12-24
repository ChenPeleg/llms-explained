export const winProbability = (own: number, other: number) =>
    1 / (1 + 10 ** ((other - own) / 400));

/** New ratings of winner and loser after a duel. */
export const afterDuel = (
    winner: number,
    loser: number,
    k = 32
): [number, number] => {
    const gain = k * (1 - winProbability(winner, loser));
    return [winner + gain, loser - gain];
};
