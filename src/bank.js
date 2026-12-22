export const parts = ["skd", "spbe", "imigrasi", "pemasyarakatan", "bersama"];
export const abc = "ABCDE";
export const names = ["SKD", "SKB"];
export const minutes = [100, 90];
export const keys = ["spbe.kum26.full.2", "imi.cat.26.1", "pas.cat.26.1"];
export const forms = [
  "Penata Kelola Informatika SPBE Ahli Pertama",
  "Pemeriksa Keimigrasian Pemula",
  "Pengaman Pemasyarakatan Pemula",
];

const nonempty = (x) => typeof x === "string" && x.trim().length > 0;
export async function loadBanks(read) {
  const ids = new Set();
  const groups = await Promise.all(
    parts.map(async (name) => {
      const [qs, ans] = await Promise.all(
        ["soal", "jawaban"].map((type) => read(name + "." + type + ".json")),
      );
      function check(valid, msg) {
        if (!valid) throw Error(name + ": " + msg);
      }
      check(
        Array.isArray(qs) && qs.length > 0,
        "Daftar soal harus berupa array berisi soal.",
      );
      check(
        ans && typeof ans === "object" && !Array.isArray(ans),
        "Jawaban harus berupa objek berisi ID.",
      );
      const rows = qs.map(({ id, topik, soal, pilihan }, idx) => {
        check(
          nonempty(id) && /^[a-zA-Z0-9_-]+$/.test(id) && !ids.has(id),
          "ID kosong, tidak valid atau ganda di nomor " + (idx + 1),
        );
        ids.add(id);
        check(nonempty(soal) && nonempty(topik), id + " perlu soal dan topik.");
        if (name === "skd")
          check(
            ["TWK", "TIU", "TKP"].includes(topik),
            id + " perlu topik TWK, TIU atau TKP.",
          );
        else check(topik !== "TKP", id + " khusus TKP hanya di SKD.");
        check(
          Array.isArray(pilihan) &&
            pilihan.length === 5 &&
            pilihan.every(nonempty) &&
            new Set(pilihan.map((s) => s.trim())).size === 5,
          id + " perlu lima pilihan berbeda.",
        );
        const a = ans[id];
        check(
          nonempty(a?.pembahasan),
          id + " belum memiliki jawaban dan pembahasan.",
        );
        if (topik === "TKP")
          check(
            !("kunci" in a) &&
              Array.isArray(a.bobot) &&
              a.bobot.length === 5 &&
              a.bobot.every(Number.isInteger) &&
              [...a.bobot].sort().join(",") === "1,2,3,4,5",
            id + " perlu bobot 1–5, satu per pilihan.",
          );
        else
          check(
            !("bobot" in a) &&
              typeof a.kunci === "string" &&
              /^[ABCDE]$/.test(a.kunci),
            id + " perlu satu kunci A–E.",
          );
        return {
          id,
          topik,
          soal,
          pilihan,
          paket: name,
          pembahasan: a.pembahasan,
          skor: a.bobot ?? pilihan.map((_, j) => (abc[j] === a.kunci ? 5 : 0)),
        };
      });
      const local = new Set(rows.map((q) => q.id));
      for (const id of Object.keys(ans))
        check(local.has(id), "Kunci tanpa soal: " + id);
      return rows;
    }),
  );
  const [skd, spbe, imi, pas, common] = groups;
  return {
    sets: [
      [skd, spbe],
      [skd, [...imi, ...common]],
      [skd, [...pas, ...common]],
    ],
    common: common.length,
  };
}
export async function fetchBank(file) {
  const res = await fetch("./data/" + file, { cache: "no-cache" });
  if (!res.ok) throw Error(file + " HTTP " + res.status);
  try {
    return await res.json();
  } catch {
    throw Error("Format JSON salah di " + file);
  }
}
export function fresh(rows, k) {
  const n = rows.length;
  return {
    rows,
    end: Date.now() + minutes[k] * 60000,
    i: 0,
    done: false,
    a: Array(n).fill(-1),
    f: Array(n).fill(false),
    order: rows.map(() => {
      const a = [0, 1, 2, 3, 4];
      for (let i = 4; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }),
  };
}
// The pre-React app stored option positions in the original best-first order.
// The one-time export rotated each record's choices by (3 * index + 1) % 5.
export function restore(z, rows, t, k) {
  if (!z) return null;
  if (z.rows) return z;
  const byId = new Map(rows.map((q) => [q.id, q]));
  const original = z.a.map((_, i) => {
    const group =
      k === 0
        ? "skd"
        : t === 0
          ? "spbe"
          : i >= 50
            ? "bersama"
            : t === 1
              ? "imigrasi"
              : "pemasyarakatan";
    const pos = k && t ? i % 50 : i;
    const id = group + "-" + String(pos + 1).padStart(3, "0");
    const q = byId.get(id);
    if (!q) throw Error("ID lama tidak ditemukan: " + id);
    return q;
  });
  return {
    ...z,
    rows: original,
    order: z.order.map((o, i) =>
      o.map((n) => (n + 5 - ((3 * (k && t ? i % 50 : i) + 1) % 5)) % 5),
    ),
  };
}
export function points(z, i) {
  return z.rows[i].skor[z.order[i][z.a[i]]] ?? 0;
}
export function total(z) {
  return z.a.reduce((sum, _, i) => sum + points(z, i), 0);
}
export const count = (z) => z.a.filter((n) => n >= 0).length;
export const max = (z) => z.a.length * 5;
export const expired = (z) => z && Date.now() >= z.end;
export const complete = (z) => Boolean(z && (z.done || expired(z)));
export function timeLeft(end, now) {
  const n = Math.max(0, Math.ceil((end - now) / 1000));
  return [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60]
    .map((x) => String(x).padStart(2, "0"))
    .join(":");
}
