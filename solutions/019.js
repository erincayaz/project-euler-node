
function isLeapYear(n) {
  if (n % 400 === 0)
    return true;
  else if (n % 100 === 0)
    return false;
  else if (n % 4 === 0)
    return true;

  return false;
}

function getDayCountOfMonths(n) {
  if (isLeapYear(n))
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  else
    return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
}

export function solve() {
  let curYear = 1901;
  let curDay = 2;
  let count = 0;
  while (curYear <= 2000) {
    const dayCount = getDayCountOfMonths(curYear);
    for (let i of dayCount) {
      curDay += i;
      curDay %= 7;

      if (curDay === 0) {
        count += 1
      }
    }
    curYear += 1;
  }

  return count
}