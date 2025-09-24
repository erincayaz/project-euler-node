function getLength(n) {
  return Math.log(n) * Math.LOG10E + 1 | 0;
}

export function solve() {
  let count = 0, product = 1, targetDigit = 1;
  for (let i = 1; i < 1_000_000; i++) {
    const numLen = getLength(i);
    if (count + numLen === targetDigit) {
      const lastDigit = i % 10;
      product *= lastDigit;
      targetDigit *= 10;
    } else if (count + numLen > targetDigit) {
      const numStr = i.toString();
      let countCopy = count;
      for (let digit of numStr) {
        countCopy++;
        if (countCopy === targetDigit) {
          product *= parseInt(digit);
          targetDigit *= 10;
        }
      }
    }
    count += numLen;
  }
  
  return product;
}