
export function solve() {
  const n = (2n ** 1000n).toString(); 
  let sum = 0;
  for (const digit of n) {
    sum += Number(digit);
  }
  return sum;
}