import { digitsOf, product, readData } from "#lib";

const ADJACENT_STRING_COUNT = 13;

export function solve() {
  const data = readData("008_number.txt");
  
  let largestProduct = 1;
  for (let i = 0; i < 988; i++) {
    const subNumber = data.substring(i, i + ADJACENT_STRING_COUNT);

    const current = product(digitsOf(subNumber));

    if (current > largestProduct)
      largestProduct = current;
  }

  return largestProduct;
}
