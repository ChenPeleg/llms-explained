import { sampleIndex, softmax } from './math';

/** The group advantage used in GRPO; zero when all rewards are equal. */
export const advantages = (rewards: number[]) => {
    const mean = rewards.reduce((a, b) => a + b, 0) / rewards.length;
    const std = Math.sqrt(
        rewards.reduce((sum, r) => sum + (r - mean) ** 2, 0) / rewards.length
    );
    return rewards.map((r) => (std > 1e-9 ? (r - mean) / std : 0));
};

/** One round: a group of attempts, a check, and a small policy step. */
export const practise = (
    logits: number[],
    success: number[],
    group: number,
    rate: number,
    random: () => number
): number[] => {
    const probabilities = softmax(logits);
    const choices = Array.from({ length: group }, () =>
        sampleIndex(probabilities, random())
    );
    const rewards = choices.map((c) => (random() < success[c] ? 1 : 0));
    const gains = advantages(rewards);
    return logits.map(
        (logit, i) =>
            logit +
            (rate / group) *
                choices.reduce(
                    (sum, c, n) =>
                        sum + gains[n] * ((c === i ? 1 : 0) - probabilities[i]),
                    0
                )
    );
};
