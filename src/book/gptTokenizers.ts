/** Real GPT vocabularies. They are large, so each is downloaded on demand. */
const loaders = {
    r50k: () => import('gpt-tokenizer/encoding/r50k_base'),
    cl100k: () => import('gpt-tokenizer/encoding/cl100k_base'),
    o200k: () => import('gpt-tokenizer/encoding/o200k_base'),
};

export type VocabularyName = keyof typeof loaders;

export interface Token {
    id: number;
    /** Contains "\uFFFD" when the token holds only part of a character. */
    text: string;
}

export type Tokenize = (text: string) => Token[];

export const loadTokenizer = async (
    name: VocabularyName
): Promise<Tokenize> => {
    const { encode, decode } = await loaders[name]();
    return (text) =>
        // Text such as "<|endoftext|>" is treated as plain characters.
        encode(text, { disallowedSpecial: new Set() }).map((id) => ({
            id,
            text: decode([id]),
        }));
};
