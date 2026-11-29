import fs from "node:fs";
import { problemFromArgs, solutionUrl } from "./problems.js";

const problem = problemFromArgs("npm run new <problem number>");

const template = `// https://projecteuler.net/problem=${problem}
import {} from "#lib";

export function solve() {
  return 0;
}
`;

try {
  // "wx" fails instead of overwriting an existing solution.
  fs.writeFileSync(solutionUrl(problem), template, { flag: "wx" });
} catch (err) {
  if (err.code !== "EEXIST") throw err;
  console.error(`Problem ${problem} already has a solution.`);
  process.exit(1);
}

console.log(`Created solutions/${String(problem).padStart(3, "0")}.js`);
