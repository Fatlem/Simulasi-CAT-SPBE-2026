import { readFile } from "node:fs/promises";
import { loadBanks, forms } from "../src/bank.js";
const { sets } = await loadBanks(async (file) => {
  try {
    return JSON.parse(await readFile("public/data/" + file, "utf8"));
  } catch (err) {
    throw new Error(file + " — " + err.message);
  }
});
sets.forEach(([a, b], t) =>
  console.log(forms[t], a.length + " SKD", b.length + " SKB"),
);
console.log(new Set(sets.flat(2).map((q) => q.id)).size, "soal unik valid");
