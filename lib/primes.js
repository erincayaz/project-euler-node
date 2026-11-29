/** Trial division over 6k ± 1 candidates. */
export function isPrime(n) {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 5; i <= limit; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

/** Prime factorization as a Map of prime -> exponent, e.g. 12 -> {2: 2, 3: 1}. */
export function primeFactors(n) {
  const factors = new Map();

  for (let p = 2; p * p <= n; p += p === 2 ? 1 : 2) {
    while (n % p === 0) {
      factors.set(p, (factors.get(p) ?? 0) + 1);
      n /= p;
    }
  }
  if (n > 1) factors.set(n, (factors.get(n) ?? 0) + 1);

  return factors;
}
