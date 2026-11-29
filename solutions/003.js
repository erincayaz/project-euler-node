const NUM = 600851475143;

export function solve() {
  let num = NUM;
  let i = -1;
  while (i <= num) {
    i += 2;
    if (num % i === 0) {
      num = num / i;
    }
  }

  return i;
}
