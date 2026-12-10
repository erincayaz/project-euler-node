// https://projecteuler.net/problem=47
import { primeFactors } from "#lib";

const TARGET = 4;

export function solve() {
  let streak = 0;

  for (let n = 2; ; n++) {
    streak = primeFactors(n).size === TARGET ? streak + 1 : 0;
    if (streak === TARGET) return n - TARGET + 1;
  }
}
