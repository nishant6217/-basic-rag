import { chunkDocument } from "./chunkDocument.js";
import { createEmbedding } from "./createEmbedding.js";
import { loadDocument } from "./loadDocument.js";
import { storeEmbeddings } from "./storeEmbedding.js";

const data = await loadDocument();

const chunks = chunkDocument(data);

console.log(chunks);

const embeddings = await createEmbedding(chunks);

console.log(embeddings);

await storeEmbeddings({
  filePath: "basic-rag/src/doc/deathWiki.txt",
  chunks,
  embeddings,
});
