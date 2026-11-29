import { sumProperDivisors } from "#lib";

function sumAmicableNumbers(limit) {
  let total = 0;
  for (let a = 2; a < limit; a++) {
    const b = sumProperDivisors(a);
    if (b !== a && sumProperDivisors(b) === a) {
      total += a;
    }
  }
  return total;
}

export function solve() {
  return sumAmicableNumbers(10000);
}
