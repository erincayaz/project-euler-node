
function isPrime(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;

  const sqrt = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= sqrt; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export function solve() {
  let maxCount = 0;
  let maxProduct = 0;

  for (let a = -999; a < 1000; a += 2) {
    for (let b = -999; b < 1000; b += 2) {
      let k = 0;
      while (true) {
        const curValue = k * k + a * k + b;
        if (curValue > 0 && isPrime(curValue)) {
          k++;
        } else {
          if (k > maxCount) {
            maxCount = k;
            maxProduct = a * b;
          }
          break;
        }
      }
    }
  }

  return maxProduct;
}
