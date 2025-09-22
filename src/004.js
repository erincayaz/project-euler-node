import { isPalindrome } from "./utils.js";

export function solve() {
  let n = 1;
  for (let i = 100; i <= 999; i++) {
    for (let j = 100; j <= 999; j++) {
      let p = i * j;
      if (isPalindrome(p) && p > n) {
        n = p;
      }
    }
  }

  return n;
}
