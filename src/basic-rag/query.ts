import { buildContext } from "./buildContext.js"
import { createEmbedding } from "./createEmbedding.js"
import { retreiveChunks } from "./retrieveChunks.js"
import { generateAnswer } from "./generateAnswer.js"

const query = "why is death not stoppable"

const [embeddings] = await createEmbedding([query])

const retrievedChunks = await retreiveChunks(embeddings)

const context = await buildContext(retrievedChunks)

const answer = await generateAnswer(query, context)

console.log("Answer:\n", answer)
