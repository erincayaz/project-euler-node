import assert from "assert";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const expected = {
  1: 233168,
  2: 4613732,
  3: 6857,
  4: 906609,
  5: 232792560,
  6: 25164150,
  7: 104743,
  8: 23514624000,
  9: 31875000,
  10: 142913828922
};

const problemNumber = process.argv[2];

let passed = 0;
let failed = 0;

async function runTest(problem) {
  const fileName = problem.toString().padStart(3, "0") + ".js";
  const problemPath = path.join(__dirname, "src", fileName);
  const problemUrl = pathToFileURL(problemPath).href;

  try {
    const { solve } = await import(problemUrl);
    assert.strictEqual(
      solve(),
      expected[problem],
      `Problem ${problem} FAILED`
    );
    console.log(`✅ Problem ${problem} PASSED`);
    passed++;
  } catch (err) {
    console.error(`❌ Problem ${problem} FAILED: ${err.message}`);
    failed++;
  }
}

async function main() {
  if (problemNumber) {
    await runTest(Number(problemNumber));
  } else {
    for (const prob of Object.keys(expected)) {
      await runTest(Number(prob));
    }
  }

  console.log("\n=== Test Summary ===");
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  if (failed === 0) {
    console.log("🎉 All tests passed!");
  } else {
    process.exitCode = 1;
  }
}

main();
