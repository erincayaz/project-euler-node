// https://projecteuler.net/problem=49
import { areAnagrams, isPrime } from "#lib";

// 1487, 4817, 8147 is the example sequence given in the problem.
const EXAMPLE_START = 1487;

export function solve() {
  for (let a = 1000; a < 10000; a++) {
    if (a === EXAMPLE_START || !isPrime(a)) continue;

    // Odd primes differ by an even number.
    for (let step = 2; a + 2 * step < 10000; step += 2) {
      const b = a + step;
      const c = b + step;

      if (isPrime(b) && isPrime(c) && areAnagrams(a, b, c)) {
        return Number(`${a}${b}${c}`);
      }
    }
  }
}
