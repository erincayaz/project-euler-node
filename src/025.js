
export function solve() {
  let prev = 1n;
  let cur = 1n;
  let i = 2;

  while (cur.toString().length < 1000) {
    const next = prev + cur;
    prev = cur;
    cur = next;
    i++;
  }

  return i;
}
