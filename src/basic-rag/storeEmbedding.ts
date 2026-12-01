import { qDrantClient } from "./config.js";

const ensureCollection = async (name: string) => {
  const { collections } = await qDrantClient.getCollections();
  const exists = collections.some((c) => c.name === name);
  if (!exists) {
    await qDrantClient.createCollection(name, {
      vectors: { size: 1536, distance: "Cosine" },
    });
  }
};

export const storeEmbeddings = async ({
  filePath,
  chunks,
  embeddings,
}: {
  filePath: any;
  chunks: any;
  embeddings: any;
}) => {
  await ensureCollection("death");
  const points = chunks.map((chunk: any, index: any) => ({
    id: index + 1,
    vector: embeddings[index],
    payload: {
      text: chunk,
      file: filePath,
    },
  }));
  return await qDrantClient.upsert("death", { points });
};
