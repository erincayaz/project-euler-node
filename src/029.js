
export function solve() {
  const allNumbers = new Set();

  for (let a = 2n; a <= 100n; a++) {
    for (let b = 2n; b <= 100n; b++) {
      allNumbers.add(a ** b);
    }
  }

  return allNumbers.size;
}
