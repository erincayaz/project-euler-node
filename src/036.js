function isPalindrome(s) {
  return s === s.split("").reverse().join("");
}

export function solve() {
  let sum = 0;

  for (let i = 0; i < 1000000; i++) {
    const d_n = i.toString();
    const b_n = i.toString(2);

    if (isPalindrome(d_n) && isPalindrome(b_n)) {
      sum += i;
    }
  }

  return sum;
}
