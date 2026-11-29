import { permutations, sum } from "#lib";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const DIVISORS = [2, 3, 5, 7, 11, 13, 17];

function canExtend(prefix) {
  const length = prefix.length;
  if (length === 1) return prefix[0] !== 0;
  if (length < 4) return true;

  const [a, b, c] = prefix.slice(-3);
  return (100 * a + 10 * b + c) % DIVISORS[length - 4] === 0;
}

export function solve() {
  const matches = permutations(DIGITS, canExtend);
  return sum(Array.from(matches, (digits) => Number(digits.join(""))));
}
