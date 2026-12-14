/** Works with both numbers and BigInts. An empty input gives 0. */
export function sum(values) {
  let total;
  for (const value of values) {
    total = total === undefined ? value : total + value;
  }
  return total ?? 0;
}

/** Works with both numbers and BigInts. An empty input gives 1. */
export function product(values) {
  let total;
  for (const value of values) {
    total = total === undefined ? value : total * value;
  }
  return total ?? 1;
}

export function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

export function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

export function isSquare(n) {
  return n >= 0 && Number.isInteger(Math.sqrt(n));
}

/** (base ** exponent) % modulus for non-negative BigInts, by repeated squaring. */
export function modPow(base, exponent, modulus) {
  let result = 1n % modulus;
  base %= modulus;

  while (exponent > 0n) {
    if (exponent % 2n === 1n) {
      result = (result * base) % modulus;
    }
    exponent /= 2n;
    base = (base * base) % modulus;
  }

  return result;
}
