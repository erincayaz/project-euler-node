const MAX_NUMBER = 1000;

export function solve() {
  const solutionMap = {};
  for (let a = 999; a >= 1; a--) {
    for (let b = 1; b <= MAX_NUMBER - a; b++) {
      const c = Math.sqrt(a**2 + b**2);
      if (!Number.isInteger(c) || (a+b+c) > 1000)
        continue;

      const sum = a+b+c;
      if (sum in solutionMap) {
        solutionMap[sum] = solutionMap[sum] + 1;
      } else {
        solutionMap[sum] = 1;
      }
    }
  }
  
  let maxObj = {number: 120, count: 3}
  for (const [number, count] of Object.entries(solutionMap)) {
    console.log(number, count);
    if (count > maxObj.count) {
      maxObj.number = number;
      maxObj.count = count;
    }
  }

  return maxObj.number;
}