import { isPrime } from "mathjs";

const TARGET_PRIME_COUNT = 10001;

export function solve() {
  let n = 3;
  let i = 2;
  while (i < TARGET_PRIME_COUNT) {
    n += 2;
    if (isPrime(n)) {
      i++;
    }
  }

  return n;
}