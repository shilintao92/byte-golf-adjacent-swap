import { readFileSync, writeFileSync, readdirSync } from "fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const swapped = text.split("\n").map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const hold = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = hold;
  }
  return chars.join("");
}).join("\n");
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
