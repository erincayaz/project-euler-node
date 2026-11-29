import fs from "node:fs";
import { answers, problemFromArgs, runProblem, solutionUrl } from "./problems.js";

const problem = problemFromArgs("npm run solve <problem number>");

if (!fs.existsSync(solutionUrl(problem))) {
  console.error(`No solution for problem ${problem}. Create one with: npm run new ${problem}`);
  process.exit(1);
}

const { result, ms } = await runProblem(problem);
console.log(`Problem ${problem}: ${result} (${ms.toFixed(3)} ms)`);

const expected = answers[problem];
if (expected === undefined) {
  console.log("No answer saved yet. Once verified, add it to answers.json.");
} else if (result === expected) {
  console.log("✅ Matches answers.json");
} else {
  console.log(`❌ Expected ${expected}`);
  process.exitCode = 1;
}
