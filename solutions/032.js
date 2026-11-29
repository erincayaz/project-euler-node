import { isPandigital } from "#lib";

export function solve() {
  const products = new Set();
  let sum = 0;

  for (let i = 1; i < 10000; i++) {
    for (let j = 1; j < Math.floor(10000 / i); j++) {
      const m = i * j;

      if (!products.has(m) && isPandigital(`${i}${j}${m}`, { length: 9 })) {
        sum += m;
        products.add(m);
      }
    }
  }

  return sum; // 45228
}
