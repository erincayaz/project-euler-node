// https://projecteuler.net/problem=44
import { isPentagonal, pentagonal } from "#lib";

// The smallest difference involving the k-th pentagonal number is with its neighbor.
const smallestGap = (k) => pentagonal(k) - pentagonal(k - 1);

export function solve() {
  let best = Infinity;

  // Once even the neighbors are too far apart, no larger k can improve on best.
  for (let k = 2; smallestGap(k) < best; k++) {
    const pk = pentagonal(k);

    // The difference grows as j decreases.
    for (let j = k - 1; j > 0; j--) {
      const pj = pentagonal(j);
      const difference = pk - pj;
      if (difference >= best) break;

      if (isPentagonal(difference) && isPentagonal(pk + pj)) {
        best = difference;
        break;
      }
    }
  }

  return best;
}
