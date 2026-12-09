// https://projecteuler.net/problem=46
import { isPrime } from "#lib";

function followsGoldbachConjecture(n) {
  for (let k = 1; 2 * k * k < n; k++) {
    if (isPrime(n - 2 * k * k)) return true;
  }
  return false;
}

export function solve() {
  for (let n = 9; ; n += 2) {
    if (!isPrime(n) && !followsGoldbachConjecture(n)) return n;
  }
}
