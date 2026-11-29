/** Returns a BigInt for a BigInt argument, a number otherwise (exact up to 18!). */
export function factorial(n) {
  const one = typeof n === "bigint" ? 1n : 1;
  let result = one;
  for (let i = one + one; i <= n; i++) {
    result *= i;
  }
  return result;
}

/** n choose k. */
export function binomial(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);

  let result = 1;
  for (let i = 1; i <= k; i++) {
    result = (result * (n - k + i)) / i;
  }
  return result;
}

/**
 * Yields every ordering of items, in lexicographic order of their positions.
 * canExtend(prefix) can return false to skip all orderings starting with prefix.
 */
export function* permutations(items, canExtend = () => true) {
  const prefix = [];
  const used = new Array(items.length).fill(false);

  function* extend() {
    if (prefix.length === items.length) {
      yield [...prefix];
      return;
    }
    for (let i = 0; i < items.length; i++) {
      if (used[i]) continue;

      used[i] = true;
      prefix.push(items[i]);
      if (canExtend(prefix)) yield* extend();
      prefix.pop();
      used[i] = false;
    }
  }

  yield* extend();
}
