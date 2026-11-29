/** Sum of letter positions in the alphabet (A = 1) for an uppercase word. */
export function alphabetValue(word) {
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    total += word.charCodeAt(i) - 64;
  }
  return total;
}
