import { isPrime } from "./utils.js";

const MAX_NUMBER = 2000000;

export function solve() {
  let sum = 5;
  for (let i = 5; i < MAX_NUMBER; i += 2) {
    if (isPrime(i)) {
      sum += i;
    }
  }

  return sum;
}