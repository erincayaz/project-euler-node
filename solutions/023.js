import { sumProperDivisors } from "#lib";

// Project Euler Problem 23
// Find the sum of all positive integers which cannot be written as the sum of two abundant numbers

function isAbundant(n) {
  return sumProperDivisors(n) > n;
}

export function solve() {
  const abundantNumbers = [];
  for (let i = 12; i < 28124; i++) {
    if (isAbundant(i)) {
      abundantNumbers.push(i);
    }
  }

  const abundantSums = new Set();
  for (let i = 0; i < abundantNumbers.length; i++) {
    for (let j = i; j < abundantNumbers.length; j++) {
      const sum = abundantNumbers[i] + abundantNumbers[j];
      if (sum <= 28123) {
        abundantSums.add(sum);
      } else {
        break;
      }
    }
  }

  let nonAbundantSum = 0;
  for (let n = 1; n <= 28123; n++) {
    if (!abundantSums.has(n)) {
      nonAbundantSum += n;
    }
  }

  return nonAbundantSum;
}
