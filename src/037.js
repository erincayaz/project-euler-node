function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const r = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= r; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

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

  const result = truncatablePrimes.reduce((a, b) => a + b, 0);
  return result;
}
