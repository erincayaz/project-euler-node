import fs from "node:fs";

const DATA_DIR = new URL("../data/", import.meta.url);

/** Contents of a file in data/, independent of the current working directory. */
export function readData(fileName) {
  return fs.readFileSync(new URL(fileName, DATA_DIR), "utf8").trim();
}

/** Parses a data file shaped like "A","B","C". */
export function readQuotedList(fileName) {
  return readData(fileName).replaceAll('"', "").split(",");
}
