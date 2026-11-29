import fs from "node:fs";

export const SOLUTIONS_DIR = new URL("../solutions/", import.meta.url);

const ANSWERS_FILE = new URL("../answers.json", import.meta.url);

export const answers = JSON.parse(fs.readFileSync(ANSWERS_FILE, "utf8"));

export function solutionUrl(problem) {
  return new URL(`${String(problem).padStart(3, "0")}.js`, SOLUTIONS_DIR);
}

export function listProblems() {
  return fs
    .readdirSync(SOLUTIONS_DIR)
    .filter((name) => /^\d+\.js$/.test(name))
    .map((name) => parseInt(name, 10))
    .sort((a, b) => a - b);
}

export async function runProblem(problem) {
  const { solve } = await import(solutionUrl(problem));

  const start = performance.now();
  const result = solve();

  return { result, ms: performance.now() - start };
}

/** Reads the problem number from the command line, exiting if it is invalid. */
export function problemFromArgs(usage) {
  const problem = Number(process.argv[2]);
  if (!Number.isInteger(problem) || problem < 1) {
    console.error(`Usage: ${usage}`);
    process.exit(1);
  }
  return problem;
}
