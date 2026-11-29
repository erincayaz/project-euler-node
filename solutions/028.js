
export function solve() {
  let sum = 0;
  for (let i = 1001; i >= 2; i -= 2) {
    for (let j = 0; j < 4; j++) {
      sum += i * i - j * (i - 1);
    }
  }
  return sum + 1;
}
