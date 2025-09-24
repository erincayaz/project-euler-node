function isPandigital(s) {
  return s.length === 9 && new Set(s).size === 9 && !s.includes("0");
}

export function solve() {
  let maxNumber = 0;

  for (let i = 1; i < 10000; i++) {
    let concatenated = "";
    let j = 1;

    while (concatenated.length < 9) {
      concatenated += (i * j).toString();
      j++;
    }

    if (isPandigital(concatenated)) {
      const num = Number(concatenated);
      if (num > maxNumber) {
        maxNumber = num;
      }
    }
  }

  return maxNumber;
}
