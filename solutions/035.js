import { isPrime } from "#lib";

function circularShifts(number) {
  const str = number.toString();
  const length = str.length;
  const shifts = [];

  for (let i = 0; i < length; i++) {
    const shiftedStr = str.slice(-i) + str.slice(0, -i);
    shifts.push(Number(shiftedStr));
  }

  return shifts;
}

function isAllShiftsPrime(n) {
  return circularShifts(n).every(isPrime);
}

export function solve() {
  let count = 1;

  for (let i = 3; i < 1000000; i += 2) {
    if (isAllShiftsPrime(i)) {
      count++;
    }
  }

  return count;
}
