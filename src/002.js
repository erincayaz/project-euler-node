const MAX_NUMBER = 4000000;

export function solve() {
  let sumEven = 2, prev = 2, cur = 3;
  
  while (cur < MAX_NUMBER) {
    cur += prev;
    prev = cur - prev;
    
    if (cur % 2 === 0) {
      sumEven += cur;
    }
  }

  return sumEven;
}
