import { seededRandom } from './math';

/**
 * Share of problems solved when a verifier picks one of `attempts` answers.
 * It gives right answers a score that is `skill` higher on average, plus noise.
 */
export const bestOfMany = (
    chance: number,
    attempts: number,
    skill: number,
    problems = 1500,
    seed = 5
) => {
    const random = seededRandom(seed);
    const noise = () =>
        Math.sqrt(-2 * Math.log(1 - random())) *
        Math.cos(2 * Math.PI * random());
    let solved = 0;
    for (let p = 0; p < problems; p++) {
        let best = -Infinity;
        let right = false;
        for (let a = 0; a < attempts; a++) {
            const correct = random() < chance;
            const score = noise() + (correct ? skill : 0);
            if (score > best) [best, right] = [score, correct];
        }
        if (right) solved++;
    }
    return solved / problems;
};
