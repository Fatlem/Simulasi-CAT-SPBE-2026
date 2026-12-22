import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  loadBanks,
  fresh,
  restore,
  points,
  total,
  max,
  timeLeft,
} from "../src/bank.js";
const read = async (f) =>
  JSON.parse(await readFile("public/data/" + f, "utf8"));
const { sets } = await loadBanks(read);
test("Every shuffled option still maps to its score", () => {
  for (const [t, db] of sets.entries())
    for (const [k, data] of db.entries()) {
      const z = fresh(data, k);
      assert.equal(total(z), 0);
      z.rows.forEach((r, i) => {
        for (let c = 0; c < 5; c++) {
          z.a[i] = c;
          assert.equal(points(z, i), r.skor[z.order[i][c]]);
        }
        z.a[i] = z.order[i].indexOf(r.skor.indexOf(5));
      });
      assert.equal(total(z), max(z));
      assert.deepEqual(restore(JSON.parse(JSON.stringify(z)), [], t, k), z);
    }
});
test("Validate keys and append a question without changing a saved session", async () => {
  const prev = fresh(sets[0][0], 0);
  const next = await loadBanks(async (f) => {
    const data = await read(f);
    if (f === "skd.soal.json")
      data.push({
        id: "contoh-baru",
        topik: "TIU",
        soal: "2+2?",
        pilihan: ["2", "3", "4", "5", "6"],
      });
    if (f === "skd.jawaban.json")
      data["contoh-baru"] = { kunci: "C", pembahasan: "Hasilnya 4." };
    return data;
  });
  assert.equal(next.sets[2][0].length, prev.rows.length + 1);
  assert.equal(
    restore(prev, next.sets[0][0], 0, 0).rows.length,
    prev.rows.length,
  );
  assert.deepEqual(next.sets[0][0].at(-1).skor, [0, 0, 5, 0, 0]);
  await assert.rejects(
    () => loadBanks(async (f) => (f === "skd.jawaban.json" ? {} : read(f))),
    /belum memiliki/,
  );
});
test("Timer never shows negative values", () => {
  assert.equal(timeLeft(6000000, 0), "01:40:00");
  assert.equal(timeLeft(5400000, 0), "01:30:00");
  assert.equal(timeLeft(10, 11), "00:00:00");
});
