import type { Localized } from './localized';

/**
 * A short story with many repeated words, so that a word model trained on it
 * has real choices to make.
 */
export const STORY: Localized = {
    en: 'the cat sat on the wall and looked at the moon . the moon looked at the cat and smiled . the dog ran to the wall and barked at the cat . the cat jumped on the roof and laughed at the dog . the dog looked at the roof and the moon laughed at the dog . the old man opened the door and called the dog . the dog ran to the old man and slept on the floor . the cat slept on the roof and the moon slept on the wall .',
    he: 'החתול ישב על הגדר והסתכל על הירח . הירח הסתכל על החתול וחייך . הכלב רץ אל הגדר ונבח על החתול . החתול קפץ על הגג וצחק על הכלב . הכלב הסתכל על הגג והירח צחק על הכלב . האיש הזקן פתח את הדלת וקרא אל הכלב . הכלב רץ אל האיש הזקן וישן על הרצפה . החתול ישן על הגג והירח ישן על הגדר .',
};

export interface Candidate {
    word: string;
    probability: number;
}

/** For each word, the words that follow it in the story, likeliest first. */
export const followers = (text: string): Map<string, Candidate[]> => {
    const words = text.split(' ');
    const counts = new Map<string, Map<string, number>>();
    words.forEach((word, i) => {
        // The last word leads back to the first, so writing never gets stuck.
        const next = words[(i + 1) % words.length];
        const row = counts.get(word) ?? new Map<string, number>();
        row.set(next, (row.get(next) ?? 0) + 1);
        counts.set(word, row);
    });
    return new Map(
        [...counts].map(([word, row]) => {
            const total = [...row.values()].reduce((a, b) => a + b, 0);
            return [
                word,
                [...row]
                    .map(([next, count]) => ({
                        word: next,
                        probability: count / total,
                    }))
                    .sort((a, b) => b.probability - a.probability),
            ];
        })
    );
};

/** Always takes the best word after subtracting `penalty` per earlier use. */
export const writeGreedily = (
    text: string,
    length: number,
    penalty: number
): string[] => {
    const table = followers(text);
    const output = [text.split(' ')[0]];
    while (output.length < length) {
        const score = ({ word, probability }: Candidate) =>
            Math.log(probability) -
            penalty * output.filter((used) => used === word).length;
        const candidates = table.get(output[output.length - 1])!;
        output.push(
            candidates.reduce((best, item) =>
                score(item) > score(best) ? item : best
            ).word
        );
    }
    return output;
};
