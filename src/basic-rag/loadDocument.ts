import { readFile } from "node:fs/promises";

export const loadDocument = async () => {
  const data = await readFile("./src/doc/deathWiki.txt", "utf-8");

  return data;
};
