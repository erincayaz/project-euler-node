function getAllDigitsOfNumber(n) {
  return n.toString().split("").map(Number);
}

export function solve() {
  const factorials = Array.from({ length: 10 }, (_, i) =>
    i === 0 ? 1 : factorial(i)
  );

  function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  }

  const UPPER_BOUND = 2540160;
  let sumFactorials = 0;

  for (let i = 10; i <= UPPER_BOUND; i++) {
    const allDigits = getAllDigitsOfNumber(i);

    let sum = 0;
    for (const d of allDigits) {
      sum += factorials[d];
      if (sum > i) break;
    }

    if (sum === i) {
      sumFactorials += i;
    }
  }

  return sumFactorials;
}
