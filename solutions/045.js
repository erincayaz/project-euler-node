// https://projecteuler.net/problem=45
import { hexagonal, isPentagonal } from "#lib";

export function solve() {
  // 40755 is H(143), so the search starts right after it.
  // Every hexagonal number is also triangular, so only pentagonality needs checking.
  for (let n = 144; ; n++) {
    const x = hexagonal(n);
    if (isPentagonal(x)) return x;
  }
}
