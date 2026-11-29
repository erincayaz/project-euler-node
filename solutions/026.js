
function isCycled(n) {
  while (n % 2 === 0) {
    n /= 2;
  }
  while (n % 5 === 0) {
    n /= 5;
  }
  return n !== 1;
}

function cycleLen(n) {
  const remainders = new Map();
  let value = 1;
  let i = 0;

  while (!remainders.has(value) && value !== 0) {
    remainders.set(value, i);
    value = (value * 10) % n;
    i++;
  }

  if (value === 0) return 0;
  return i - remainders.get(value);
}

export function solve() {
  let maxCycleLen = 0;
  let maxCycleNum = 0;

  for (let i = 2; i < 1000; i++) {
    if (isCycled(i)) {
      const cLen = cycleLen(i);
      if (cLen > maxCycleLen) {
        maxCycleLen = cLen;
        maxCycleNum = i;
      }
    }
  }

  return maxCycleNum
}
