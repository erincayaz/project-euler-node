import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const problemNumber = process.argv[2];

if (!problemNumber) {
  console.error("You need to give problem number as an argument!");
  process.exit(1);
}

const fileName = problemNumber.toString().padStart(3, "0") + ".js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const problemPath = path.join(__dirname, "src", fileName);

const problemUrl = pathToFileURL(problemPath).href;

const { solve } = await import(problemUrl);

console.log(`Problem ${problemNumber}:`, solve());
