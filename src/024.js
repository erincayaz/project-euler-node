
function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= n; i++) {
    result *= i;
  }
  return result;
}

const MAX_NUMBER_OF_PERMUTATION = 1000000;

export function solve() {
  let curPermutation = "";
  let numberOfPermutation = 0;
  let i = 9;
  let curNumber = 0;

  while (curPermutation.length < 10) {
    const tempNumberPermutation = numberOfPermutation + Number(factorial(BigInt(i)));
    
    if (tempNumberPermutation < MAX_NUMBER_OF_PERMUTATION) {
      curNumber++;
      while (curPermutation.includes(curNumber.toString())) {
        curNumber++;
      }
      numberOfPermutation = tempNumberPermutation;
    } else {
      curPermutation += curNumber.toString();
      curNumber = 0;
      i--;
    }
  }

  return parseInt(curPermutation);
}