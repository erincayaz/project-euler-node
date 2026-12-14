// https://projecteuler.net/problem=48
import { modPow } from "#lib";

// Only the last ten digits are asked for.
const MOD = 10n ** 10n;

export function solve() {
  let sum = 0n;
  for (let i = 1n; i <= 1000n; i++) {
    sum += modPow(i, i, MOD);
  }
  return Number(sum % MOD);
}
