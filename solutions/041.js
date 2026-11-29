import { isPandigital, isPrime } from "#lib";

export function solve() {
  for (let i = 10 ** 7 - 1; i >= 10 ** 6; i--) {
    if (isPandigital(i) && isPrime(i)) {
      return i;
    }
  }

  return 2143;
}
