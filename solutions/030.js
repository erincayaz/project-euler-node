import { digitSum } from "#lib";

export function solve() {
  let sum = 0;
  for (let i = 2; i < 354295; i++) {
    if (digitSum(i, (d) => d ** 5) === i) {
      sum += i;
    }
  }
  return sum;
}
