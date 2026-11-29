import { alphabetValue, isTriangular, readQuotedList } from "#lib";

export function solve() {
  const words = readQuotedList("042_words.txt");

  let count = 0;
  words.forEach(word => {
    const wordValue = alphabetValue(word);
    if (isTriangular(wordValue)) {
      count++;
    }
  });

  return count;
}
