
function sumProperDivisors(n) {
  let sum = 1;
  const sqrt = Math.sqrt(n);
  for (let i = 2; i <= sqrt; i++) {
    if (n % i === 0) {
      sum += i;
      const j = n / i;
      if (j !== i) {
        sum += j;
      }
    }
  }
  return sum;
}

function sumAmicableNumbers(limit) {
  let total = 0;
  for (let a = 2; a < limit; a++) {
    const b = sumProperDivisors(a);
    if (b !== a && sumProperDivisors(b) === a) {
      total += a;
    }
  }
  return total;
}

export function solve() {
  return sumAmicableNumbers(10000);
}
