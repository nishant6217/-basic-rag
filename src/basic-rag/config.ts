import OpenAI from "openai";
import "dotenv/config";
import { QdrantClient } from "@qdrant/js-client-rest";


export const opneApiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});




export const qDrantClient = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});
