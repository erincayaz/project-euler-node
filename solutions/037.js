import { isPrime, sum } from "#lib";

function isTruncatablePrime(n) {
  const s = n.toString();
  if (s.length === 1) return false;

  for (let i = 0; i < s.length; i++) {
    if (!isPrime(Number(s.slice(i)))) return false;
  }
  for (let i = 0; i < s.length; i++) {
    if (!isPrime(Number(s.slice(0, s.length - i)))) return false;
  }
  return true;
}

export function solve() {
  const truncatablePrimes = [];
  let n = 11;

  while (truncatablePrimes.length < 11) {
    if (isPrime(n) && isTruncatablePrime(n)) {
      truncatablePrimes.push(n);
    }
    n += 2;
  }

  const result = sum(truncatablePrimes);
  return result;
}
