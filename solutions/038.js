import { isPandigital } from "#lib";

export function solve() {
  let maxNumber = 0;

  for (let i = 1; i < 10000; i++) {
    let concatenated = "";
    let j = 1;

    while (concatenated.length < 9) {
      concatenated += (i * j).toString();
      j++;
    }

    if (isPandigital(concatenated, { length: 9 })) {
      const num = Number(concatenated);
      if (num > maxNumber) {
        maxNumber = num;
      }
    }
  }

  return maxNumber;
}
