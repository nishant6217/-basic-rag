import { opneApiClient } from "./config.js";

export const generateAnswer = async (query: string, context: string): Promise<string> => {
  const response = await opneApiClient.responses.create({
    model: "gpt-4o-mini",
    instructions:
      "You are a helpful assistant. Answer the user's question using only the provided context. " +
      "If the context does not contain enough information, say so.\n\n" +
      `Context:\n${context}`,
    input: query,
    text: {
      format: {
        type: "json_schema",
        name: "rag_answer",
        schema: {
          type: "object",
          properties: {
            answer: {
              type: "string",
              description: "A concise answer to the user's question",
            },
            key_points: {
              type: "array",
              items: { type: "string" },
              description: "Bullet points summarizing the main ideas",
            },
            confidence: {
              type: "string",
              enum: ["high", "medium", "low"],
              description: "How well the context supports the answer",
            },
            grounding: {
              type: "array",
              description: "Excerpts from the context that directly support the answer",
              items: {
                type: "object",
                properties: {
                  excerpt: {
                    type: "string",
                    description: "Relevant quote from the source context",
                  },
                  relevance: {
                    type: "string",
                    description: "Why this excerpt supports the answer",
                  },
                },
                required: ["excerpt", "relevance"],
                additionalProperties: false,
              },
            },
          },
          required: ["answer", "key_points", "confidence", "grounding"],
          additionalProperties: false,
        },
        strict: true,
      },
    },
  });

  return response.output_text;
};
