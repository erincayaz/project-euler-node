// Project Euler Problem 23
// Find the sum of all positive integers which cannot be written as the sum of two abundant numbers

function getProperDivisorsSum(n) {
  if (n === 1) return 0;
  let sum = 1;
  const sqrt = Math.floor(Math.sqrt(n));
  for (let i = 2; i <= sqrt; i++) {
    if (n % i === 0) {
      sum += i;
      const other = n / i;
      if (other !== i) sum += other;
    }
  }
  return sum;
}

function isAbundant(n) {
  return getProperDivisorsSum(n) > n;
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
