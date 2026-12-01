export const buildContext = async (chunks: any[]): Promise<string> => {
  return chunks
    .map((chunk, i) => `[${i + 1}] ${chunk.payload.text}`)
    .join("\n\n");
};
