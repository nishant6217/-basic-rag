import { opneApiClient } from "./config.js";

export const createEmbedding = async (input: any) => {
  const openAiRsp = await opneApiClient.embeddings.create({
    model: "text-embedding-3-small",
    input,
    encoding_format: "float",
    dimensions: 1536,
  });

  return openAiRsp.data.map((x) => x.embedding);
};
