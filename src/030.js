
function sumOfDigitsToFifth(n) {
  let product = 0;
  let num = n;
  while (num >= 1) {
    const d = num % 10;
    product += d ** 5;
    num = Math.floor(num / 10);
  }
  return product;
}

export function solve() {
  let sum = 0;
  for (let i = 2; i < 354295; i++) {
    if (sumOfDigitsToFifth(i) === i) {
      sum += i;
    }
  }
  return sum;
}
