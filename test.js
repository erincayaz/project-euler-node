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
  10: 142913828922,
  11: 70600674,
  12: 76576500,
  13: 5537376230,
  14: 837799,
  15: 137846528820,
  16: 1366,
  17: 21124,
  18: 1074,
  19: 171,
  20: 648,
  21: 31626,
  22: 871198282,
  23: 4179871,
  24: 2783915460,
  25: 4782,
  26: 983,
  27: -59231,
  28: 669171001,
  29: 9183,
  30: 443839,
  31: 73682,
  32: 45228,
  33: 100,
  34: 40730,
  35: 55,
  36: 872187,
  37: 748317,
  38: 932718654,
  39: 840,
  40: 210,
  41: 7652413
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

    const start = process.hrtime.bigint(); // high resolution timer
    const result = solve();
    const end = process.hrtime.bigint();

    assert.strictEqual(result, expected[problem], `Problem ${problem} FAILED`);

    const ms = Number(end - start) / 1e6; // nanoseconds → ms
    console.log(`✅ Problem ${problem} PASSED (${ms.toFixed(3)} ms)`);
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
