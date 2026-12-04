import { isSquare } from "./math.js";

/** n is triangular (k(k+1)/2) exactly when 8n + 1 is a perfect square. */
export function isTriangular(n) {
  return isSquare(8 * n + 1);
}

/** The n-th pentagonal number: 1, 5, 12, 22, ... */
export function pentagonal(n) {
  return (n * (3 * n - 1)) / 2;
}

/** Inverts pentagonal(n) = x and checks that the root n is a positive integer. */
export function isPentagonal(x) {
  return Number.isInteger((1 + Math.sqrt(24 * x + 1)) / 6);
}

/** The n-th hexagonal number: 1, 6, 15, 28, ... */
export function hexagonal(n) {
  return n * (2 * n - 1);
}

/** Inverts hexagonal(n) = x and checks that the root n is a positive integer. */
export function isHexagonal(x) {
  return Number.isInteger((1 + Math.sqrt(8 * x + 1)) / 4);
}
