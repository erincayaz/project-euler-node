import { digitsOf, factorial } from "#lib";

export function solve() {
  const factorials = Array.from({ length: 10 }, (_, i) => factorial(i));

  const UPPER_BOUND = 2540160;
  let sumFactorials = 0;

  for (let i = 10; i <= UPPER_BOUND; i++) {
    const allDigits = digitsOf(i);

    let sum = 0;
    for (const d of allDigits) {
      sum += factorials[d];
      if (sum > i) break;
    }

    if (sum === i) {
      sumFactorials += i;
    }
  }

  return sumFactorials;
}
