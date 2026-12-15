import assert from "node:assert/strict";
import { test } from "node:test";
import * as lib from "#lib";

test("primes", () => {
  assert.deepEqual([...Array(30).keys()].filter(lib.isPrime), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  assert.deepEqual([...lib.primeFactors(360)], [[2, 3], [3, 2], [5, 1]]);
  assert.deepEqual([...lib.primeFactors(1)], []);
});

test("divisors", () => {
  assert.equal(lib.countDivisors(28), 6);
  assert.equal(lib.sumProperDivisors(1), 0);
  assert.equal(lib.sumProperDivisors(220), 284);
  assert.equal(lib.sumProperDivisors(49), 8);
});

test("math", () => {
  assert.equal(lib.sum([]), 0);
  assert.equal(lib.sum([1n, 2n]), 3n);
  assert.equal(lib.product([2, 3, 4]), 24);
  assert.equal(lib.gcd(48, 18), 6);
  assert.equal(lib.lcm(4, 6), 12);
  assert.equal(lib.modPow(4n, 13n, 497n), 445n);
  assert.equal(lib.modPow(9999999999n, 2n, 10n ** 10n), 1n);
  assert.equal(lib.modPow(5n, 0n, 7n), 1n);
  assert.equal(lib.modPow(5n, 0n, 1n), 0n);
  assert.equal(lib.isSquare(0), true);
  assert.equal(lib.isSquare(15), false);
});

test("figurate", () => {
  assert.equal(lib.isTriangular(55), true);
  assert.equal(lib.isTriangular(56), false);
  assert.deepEqual([1, 2, 3, 4, 5].map(lib.pentagonal), [1, 5, 12, 22, 35]);
  assert.equal(lib.isPentagonal(35), true);
  assert.equal(lib.isPentagonal(36), false);
  assert.equal(lib.isPentagonal(0), false);
  assert.deepEqual([1, 2, 3, 4, 5].map(lib.hexagonal), [1, 6, 15, 28, 45]);
  assert.equal(lib.isHexagonal(45), true);
  assert.equal(lib.isHexagonal(46), false);
  assert.equal(lib.isHexagonal(0), false);
});

test("digits", () => {
  assert.deepEqual(lib.digitsOf(1203n), [1, 2, 0, 3]);
  assert.deepEqual(lib.digitsOf(1203), [1, 2, 0, 3]);
  assert.deepEqual(lib.digitsOf(0), [0]);
  assert.equal(lib.digitSum(123, (d) => d ** 2), 14);
  assert.equal(lib.isPalindrome(9009), true);
  assert.equal(lib.isPalindrome("ab"), false);
  assert.equal(lib.isPandigital(2143), true);
  assert.equal(lib.isPandigital(2243), false);
  assert.equal(lib.isPandigital(1023), false);
  assert.equal(lib.isPandigital(1023, { from: 0 }), true);
  assert.equal(lib.isPandigital(2143, { length: 9 }), false);
  assert.equal(lib.areAnagrams(1487, 4817, 8147), true);
  assert.equal(lib.areAnagrams(1487, 4817, 8148), false);
  assert.equal(lib.areAnagrams(112, 121), true);
  assert.equal(lib.areAnagrams(112, 122), false);
  assert.equal(lib.areAnagrams(5), true);
});

test("combinatorics", () => {
  assert.equal(lib.factorial(0), 1);
  assert.equal(lib.factorial(5), 120);
  assert.equal(lib.factorial(20n), 2432902008176640000n);
  assert.equal(lib.binomial(40, 20), 137846528820);
  assert.equal(lib.binomial(5, 6), 0);
  assert.deepEqual(
    [...lib.permutations([0, 1, 2])].map((p) => p.join("")),
    ["012", "021", "102", "120", "201", "210"],
  );
  assert.equal([...lib.permutations([0, 1, 2], (p) => p[0] !== 0)].length, 4);
});

test("strings", () => {
  assert.equal(lib.alphabetValue("COLIN"), 53);
});
