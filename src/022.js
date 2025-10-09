import fs from "fs";

function nameScore(name) {
  return [...name].reduce((acc, ch) => acc + (ch.charCodeAt(0) - 64), 0);
}

export function solve() {
  const data = fs.readFileSync("./input/0022_names.txt", "utf8");

  const names = data.replace(/"/g, "").split(",").sort();

  let total = 0;
  for (let i = 0; i < names.length; i++) {
    total += nameScore(names[i]) * (i + 1);
  }

  return total;
}