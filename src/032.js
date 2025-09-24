function getAllDigitsOfNumber(n) {
  return n.toString().split("").map(Number);
}

function compute(arr) {
  const s = new Set();
  for (const i of arr) {
    if (i === 0 || s.has(i)) {
      return false;
    }
    s.add(i);
  }
  return s.size === 9;
}

export function solve() {
  const products = new Set();
  let sum = 0;

  for (let i = 1; i < 10000; i++) {
    for (let j = 1; j < Math.floor(10000 / i); j++) {
      const m = i * j;
      const arr = [
        ...getAllDigitsOfNumber(i),
        ...getAllDigitsOfNumber(j),
        ...getAllDigitsOfNumber(m),
      ];

      if (!products.has(m) && compute(arr)) {
        sum += m;
        products.add(m);
      }
    }
  }

  return sum; // 45228
}
