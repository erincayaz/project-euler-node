
export function solve() {
  for (let a = 1; a < 1000; a++) {
    for (let b = 0; b < 1000; b++) {
      const c = Math.sqrt(a*a + b*b);

      if (Number.isInteger(c) && a + b + c === 1000)
        return a*b*c;
    }
  }

  return 0;
}