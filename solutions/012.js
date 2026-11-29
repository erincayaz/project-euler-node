import { countDivisors } from "#lib";

function findTriangleWithDivisors(minDivisors) {
  let n = 1;
  let i = 2;

  while (countDivisors(n) <= minDivisors) {
    n += i;
    i++;
  }

  return n;
}

export function solve() {
  const result = findTriangleWithDivisors(500);
  return result;
}
