/** Digits of a non-negative integer (number or BigInt), most significant first. */
export function digitsOf(n) {
  if (typeof n === "bigint") return Array.from(n.toString(), Number);

  // Arithmetic is much faster than going through a string in hot loops.
  const digits = [];
  do {
    digits.push(n % 10);
    n = Math.floor(n / 10);
  } while (n > 0);
  return digits.reverse();
}

/** Sum of the digits, optionally mapping each one first (e.g. d => d ** 5). */
export function digitSum(n, map = (d) => d) {
  let total = 0;
  for (const d of digitsOf(n)) {
    total += map(d);
  }
  return total;
}

export function isPalindrome(value) {
  const s = value.toString();
  for (let i = 0, j = s.length - 1; i < j; i++, j--) {
    if (s[i] !== s[j]) return false;
  }
  return true;
}

/**
 * True when value uses each of the digits from..from+length-1 exactly once.
 * By default: 1..n pandigital, where n is the length of value.
 */
export function isPandigital(value, { length = String(value).length, from = 1 } = {}) {
  const s = String(value);
  if (s.length !== length) return false;

  let seen = 0;
  for (let i = 0; i < s.length; i++) {
    const d = s.charCodeAt(i) - 48;
    if (d < from || d >= from + length || seen & (1 << d)) return false;
    seen |= 1 << d;
  }
  return true;
}

/** True when all values are rearrangements of the same digits, e.g. 1487 and 4817. */
export function areAnagrams(...values) {
  const key = (value) => Array.from(String(value)).sort().join("");
  const first = key(values[0]);
  return values.every((value) => key(value) === first);
}
