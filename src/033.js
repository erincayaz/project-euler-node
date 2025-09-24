function getAllDigitsOfNumber(n) {
  return n.toString().split("").map(Number);
}

export function solve() {
  let product = 1;

  for (let i = 11; i < 100; i++) {
    for (let j = i + 1; j < 100; j++) {
      const f1 = i / j;

      const dI = getAllDigitsOfNumber(i);
      const dJ = getAllDigitsOfNumber(j);

      if (dI[1] === 0 || dJ[1] === 0) continue;

      let f2 = 0;
      if (dI[0] === dJ[1]) {
        f2 = dI[1] / dJ[0];
      } else if (dI[1] === dJ[0]) {
        f2 = dI[0] / dJ[1];
      } else if (dI[1] === dJ[1]) {
        f2 = dI[0] / dJ[0];
      } else if (dI[0] === dJ[0]) {
        f2 = dI[1] / dJ[1];
      }

      if (f2 !== 0 && f1 === f2) {
        product *= j / i;
      }
    }
  }

  return product;
}
