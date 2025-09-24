/*
2 3 5 6 8 9 digited numbers are not prime because they are divisible by 3
and because I think that the answer has 7 digit I only take numbers that
have 7 digits into account
*/

function isPrime(n) {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 5; i <= limit; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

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
