import { useState } from "react";
import { abc, forms, points, total, count, max } from "./bank";
export function Review({ z, read, t, k, home }) {
  const [topic, setTopic] = useState(""),
    [filter, setFilter] = useState("all");
  const stats = new Map(),
    score = total(z);
  const records = z.rows.map((r, i) => {
    const p = points(z, i),
      a = stats.get(r.topik) ?? [0, 0];
    stats.set(r.topik, [a[0] + p, a[1] + 5]);
    return { r, i, p };
  });
  const value = (label) => stats.get(label)?.[0] ?? 0;
  const general =
    value("TWK") >= 65 && value("TIU") >= 80 && value("TKP") >= 166;
  const laude = score >= 311 && value("TIU") >= 85;
  const visible = records.filter(
    ({ r, i, p }) =>
      (!topic || topic === r.topik) &&
      { all: true, miss: p < 5, blank: z.a[i] < 0, mark: z.f[i] }[filter],
  );
  return (
    <>
      <section>
        <nav>
          <button onClick={home}>← Menu</button>
          <button onClick={() => window.print()}>Cetak / PDF</button>
        </nav>
        <hr />
        <b>{forms[t]}</b>
        <br />
        {read ? (
          <>
            <h2>Mode belajar · {z.rows.length} soal</h2>
            <p>
              Urutan opsi diacak untuk tampilan ini. Cocokkan teks jawaban jika
              mengulang sesi.
            </p>
          </>
        ) : (
          <>
            <span className="tag">
              {z.auto ? "Waktu habis" : "Sesi selesai"}
            </span>
            <div className="score">
              {score} / {max(z)}
            </div>
            <p>
              {count(z)} terjawab · {z.a.length - count(z)} kosong ·{" "}
              {records.filter(({ p }) => p === 5).length} pilihan bernilai penuh
            </p>
            <p>
              {[...stats].map(([label, v], idx) => (
                <span key={label}>
                  {idx ? "   ·   " : ""}
                  <b>{label}</b> {v.join("/")}
                </span>
              ))}
            </p>
            {k ? (
              <p>
                {t
                  ? "Skor latihan CAT ini belum mencakup tahapan SKB tambahan."
                  : "Rincian topik merupakan pengelompokan latihan. Nilai SKB masuk perhitungan akhir dengan bobot 60%."}
              </p>
            ) : (
              <div className="note">
                Ambang umum (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166){" "}
                <strong>{general ? "terpenuhi" : "belum terpenuhi"}</strong>
                <br />
                Lulusan terbaik (total ≥ 311, TIU ≥ 85){" "}
                <strong>{laude ? "terpenuhi" : "belum terpenuhi"}</strong>
                <br />
                <small>
                  Gunakan kategori sesuai lamaran. Kelanjutan ke SKB juga
                  ditentukan peringkat. Nilai TKP simulasi.
                </small>
              </div>
            )}
          </>
        )}
        <hr />
        <nav>
          <select
            aria-label="Topik"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="">Semua topik</option>
            {[...stats.keys()].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          {!read && (
            <select
              aria-label="Status"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">Semua jawaban</option>
              <option value="miss">Nilai di bawah 5</option>
              <option value="blank">Kosong</option>
              <option value="mark">Ragu-ragu</option>
            </select>
          )}
        </nav>
        <small>Cetak mengikuti filter yang aktif.</small>
      </section>
      <div id="list">
        {visible.length === 0 && (
          <section>Tidak ada soal sesuai filter ini.</section>
        )}
        {visible.map(({ r, i, p }) => (
          <article key={r.id}>
            <span className="tag">
              {r.topik} / {i + 1}
              {z.f[i] ? " ★" : ""}
            </span>
            <h2>{r.soal}</h2>
            <ol type="A">
              {z.order[i].map((j, c) => (
                <li key={j}>
                  {r.skor[j] === 5 ? <b>{r.pilihan[j]} ✓</b> : r.pilihan[j]}
                  {r.topik === "TKP" ? " (" + r.skor[j] + " poin)" : ""}
                  {z.a[i] === c ? " ← pilihan Anda" : ""}
                </li>
              ))}
            </ol>
            <div className="note">
              <b>Kunci {abc[z.order[i].indexOf(r.skor.indexOf(5))]}</b>
              {!read && (
                <>
                  {" "}
                  ·{" "}
                  <strong className={p < 5 ? "bad" : ""}>
                    {z.a[i] < 0 ? "Kosong" : abc[z.a[i]]} · {p}/5
                  </strong>
                </>
              )}
              <br />
              {r.pembahasan}
            </div>
          </article>
        ))}
      </div>
      <nav>
        <button onClick={() => window.scrollTo(0, 0)}>↑ Ke atas</button>
        <button onClick={home}>Menu</button>
      </nav>
    </>
  );
}
