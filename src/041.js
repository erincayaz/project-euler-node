import { isPrime } from "./utils.js";

function isPandigital(n, digits=7) {
  let seen = 0;
  let count = 0;
  while (n > 0) {
    const d = n % 10;
    if (d === 0 || (seen & (1 << d))) return false;
    seen |= 1 << d;
    n = Math.floor(n / 10);
    count++;
  }
  return count === digits && seen === (1 << (digits + 1)) - 2;
}

export function solve() {
  for (let i = 10 ** 7 - 1; i >= 10 ** 6; i--) {
    if (isPandigital(i) && isPrime(i)) {
      return i;
    }
  }

  return 2143;
}
