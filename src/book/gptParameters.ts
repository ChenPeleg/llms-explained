interface Settings {
    vocabulary: number;
    width: number;
    layers: number;
    context: number;
}

/** Parameters of the project's PyTorch model. The number of heads is irrelevant. */
export const gptParameters = ({
    vocabulary,
    width,
    layers,
    context,
}: Settings) => ({
    embeddings: (vocabulary + context) * width,
    // Query, key and value without bias, then the output with bias.
    attention: layers * (3 * width * width + width * width + width),
    feedForward: layers * (2 * 4 * width * width + 4 * width + width),
    norms: (2 * layers + 1) * 2 * width,
    output: vocabulary * width + vocabulary,
});
