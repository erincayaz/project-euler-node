
function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= n; i++) {
    result *= i;
  }
  return result;
}

export function solve() {
  const f = factorial(100n).toString();

  let sum = 0;
  for (const digit of f) {
    sum += Number(digit);
  }

  return sum;
}
