import { primeFactors } from "./primes.js";

export function countDivisors(n) {
  let count = 1;
  for (const exponent of primeFactors(n).values()) {
    count *= exponent + 1;
  }
  return count;
}

/** Sum of all divisors of n smaller than n itself. */
export function sumProperDivisors(n) {
  if (n <= 1) return 0;

  let sum = 1;
  const limit = Math.sqrt(n);
  for (let i = 2; i <= limit; i++) {
    if (n % i === 0) {
      sum += i;
      const pair = n / i;
      if (pair !== i) sum += pair;
    }
  }
  return sum;
}
