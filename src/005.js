import { lcm } from "mathjs";

const MAX_NUMBER = 20;

export function solve() {
  let p = 1;
  for (let i = 2; i <= MAX_NUMBER; i++) {
    p = lcm(p, i);
  }

  return p;
}
