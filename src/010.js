import { isPrime } from "mathjs";

const MAX_NUMBER = 2000000;

export function solve() {
  let sum = 0;
  for (let i = 1; i < MAX_NUMBER; i++) {
    if (isPrime(i)) {
      sum += i;
    }
  }

  return sum;
}