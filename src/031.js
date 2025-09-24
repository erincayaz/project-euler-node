function count(coins, n, sum) {
  if (sum === 0) return 1;
  if (sum < 0) return 0;
  if (n <= 0) return 0;

  return count(coins, n - 1, sum) + count(coins, n, sum - coins[n - 1]);
}

export function solve() {
  const coins = [1, 2, 5, 10, 20, 50, 100, 200];
  return count(coins, coins.length, 200); // 73682
}
