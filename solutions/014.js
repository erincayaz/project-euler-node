const collatzCache = new Map();

function collatz(n) {
  if (n === 1) return 1;
  if (collatzCache.has(n)) return collatzCache.get(n);

  let result;
  if (n % 2 === 0) {
    result = 1 + collatz(n / 2);
  } else {
    result = 1 + collatz(3 * n + 1);
  }

  collatzCache.set(n, result);
  return result;
}

export function solve() {
  let maxCount = 1;
  let maxNumber = 1;

  for (let i = 1; i < 1000000; i++) {
    const c = collatz(i);
    if (c > maxCount) {
      maxCount = c;
      maxNumber = i;
    }
  }

  return maxNumber;
}