export function isPalindrome(n) {
  if (typeof n === "number") {
    n = n.toString();
  } else if (typeof(n) !== String) {
    return false;
  }

  const midIdx = Math.floor(n.length / 2)
  for (let i = 0; i <= midIdx; i++) {
    const ch1 = n[i];
    const ch2 = n[n.length - i - 1];

    if (ch1 !== ch2) return false;
  }

  return true;
}
