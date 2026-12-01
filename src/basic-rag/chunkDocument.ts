export const chunkDocument = (data: any) => {
  return data
    .trim()
    .split("\n\n")
    .map((chunk: any) => chunk.trim())
    .filter((chunk: any) => chunk.length > 0);
};
