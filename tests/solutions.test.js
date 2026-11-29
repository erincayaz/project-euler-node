import assert from "node:assert/strict";
import { test } from "node:test";
import { answers, listProblems, runProblem } from "../scripts/problems.js";

const problems = listProblems();

for (const problem of problems) {
  const expected = answers[problem];
  const options = expected === undefined ? { todo: "no answer in answers.json" } : {};

  test(`problem ${problem}`, options, async () => {
    const { result } = await runProblem(problem);
    assert.equal(result, expected);
  });
}

test("every saved answer has a solution", () => {
  const missing = Object.keys(answers).filter((n) => !problems.includes(Number(n)));
  assert.deepEqual(missing, []);
});
