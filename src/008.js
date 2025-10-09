import fs from "fs";

const ADJACENT_STRING_COUNT = 13;

export function solve() {
  const data = fs.readFileSync("./input/0008_number.txt", "utf-8");
  
  let largestProduct = 1;
  for (let i = 0; i < 988; i++) {
    const subNumber = data.substring(i, i + ADJACENT_STRING_COUNT);

    let product = 1;
    for (let j = 0; j < ADJACENT_STRING_COUNT; j++)
      product *= parseInt(subNumber[j]);

    if (product > largestProduct)
      largestProduct = product;
  }

  return largestProduct;
}