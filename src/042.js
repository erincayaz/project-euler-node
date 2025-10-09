import { isSquare } from "./utils.js";
import fs from "fs";

function isTriangleNumber(n) {
  let discriminant = 1 + 8 * n;
  if (isSquare(discriminant)) {
    let root = Math.sqrt(discriminant);
    if (root % 2 === 1) {
      return true;
    }
  }

  return false;
}

function calculateWordValue(word) {
  let total = 0;
  word.split("").forEach((char) => {
    total += char.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
  });

  return total;
}

export function solve() {
  const data = fs.readFileSync("./input/0042_words.txt", "utf8");

  const words = data.replace(/"/g, "").split(",");

  let count = 0;
  words.forEach(word => {
    const wordValue = calculateWordValue(word);
    if (isTriangleNumber(wordValue)) {
      count++;
    }
  });

  return count;
}