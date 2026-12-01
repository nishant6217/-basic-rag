import { qDrantClient } from "./config.js";

export const retreiveChunks = async (query: any) => {
    const results = await qDrantClient.query("death",{
        query,
        limit: 3,
        with_payload: true,
        score_threshold: 0.5
    })
    return results.points.map((point => point))
};
