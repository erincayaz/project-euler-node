function primeFactors(n) {
  const factors = {};
  let count = 0;

  while (n % 2 === 0) {
    count++;
    n = Math.floor(n / 2);
  }
  if (count > 0) {
    factors[2] = count;
  }

  for (let i = 3; i <= Math.floor(Math.sqrt(n)); i += 2) {
    count = 0;
    while (n % i === 0) {
      count++;
      n = Math.floor(n / i);
    }
    if (count > 0) {
      factors[i] = count;
    }
  }

  if (n > 2) {
    factors[n] = 1;
  }

  return factors;
}

function numberOfDivisors(n) {
  const factors = primeFactors(n);
  let divisorCount = 1;

  for (const count of Object.values(factors)) {
    divisorCount *= count + 1;
  }
  return divisorCount;
}

function findTriangleWithDivisors(minDivisors) {
  let n = 1;
  let i = 2;

  while (numberOfDivisors(n) <= minDivisors) {
    n += i;
    i++;
  }

  return n;
}

export function solve() {
  const result = findTriangleWithDivisors(500);
  return result;
}
