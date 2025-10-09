export function isPalindrome(n) {
  if (typeof n === "number") {
    n = n.toString();
  }

  for (let i = 0; i < Math.floor(n.length / 2); i++) {
    if (n[i] !== n[n.length - i - 1])
      return false;
  }

  return true;
}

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

export function isSquare(n) {
  return n > 0 && Math.sqrt(n) % 1 === 0;
}
