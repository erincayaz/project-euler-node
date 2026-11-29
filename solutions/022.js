import { alphabetValue, readQuotedList } from "#lib";

export function solve() {
  const names = readQuotedList("022_names.txt").sort();

  let total = 0;
  for (let i = 0; i < names.length; i++) {
    total += alphabetValue(names[i]) * (i + 1);
  }

  return total;
}
