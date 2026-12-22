import { Banner, Icon } from "./Visuals";
import { forms, names, minutes, complete, count, total, max } from "./bank";
const ministry = (t) => (t ? "Kemenimipas" : "Kemenkum");
const full = (t) =>
  t ? "Kementerian Imigrasi dan Pemasyarakatan" : "Kementerian Hukum";
const descriptions = [
  "Unit Utama · Aplikasi, infrastruktur dan tata kelola SPBE.",
  "Dokumen perjalanan, izin tinggal dan pemeriksaan di perbatasan.",
  "Fungsi pemasyarakatan, keamanan dan pelayanan penghuni.",
];
export function Menu({ banks, history, choose }) {
  const size = (t) => banks.sets[t][1].length - banks.common;
  return (
    <>
      <div className="hero intro relative isolate overflow-hidden text-white">
        <Banner />
        <span className="tag">Latihan CPNS 2026</span>
        <h1>Pilih formasi</h1>
        <p>Mulai simulasi dengan timer atau pelajari kunci dan pembahasan.</p>
      </div>
      <div className="choices">
        {forms.map((f, t) => (
          <section key={f}>
            <div className="ministry flex gap-[13px] items-center">
              <img
                width="52"
                height="52"
                alt=""
                src={t ? "./kemenimipas.png" : "./kemenkum.webp"}
              />
              <div>
                <b>{ministry(t)}</b>
                <small>{full(t)}</small>
              </div>
            </div>
            <h2>{f}</h2>
            <p>{descriptions[t]}</p>
            <div className="metrics flex flex-wrap gap-[19px]">
              {banks.sets[t].map((data, k) => (
                <span key={k}>
                  <Icon name={k ? "file" : "book"} />
                  {data.length} {names[k]}
                </span>
              ))}
            </div>
            <div className="resume flex flex-wrap gap-[9px]">
              {history[t].map(
                (z, k) =>
                  z && (
                    <span key={k}>
                      {names[k]} ·{" "}
                      {complete(z)
                        ? total(z) + "/" + max(z)
                        : count(z) + " terjawab"}
                    </span>
                  ),
              )}
            </div>
            <button
              className="go"
              onClick={() => choose(t)}
              aria-label={"Buka latihan " + f}
            >
              Buka latihan
            </button>
          </section>
        ))}
      </div>
      <details>
        <summary>Tentang paket soal</summary>
        <p>
          Semua formasi memakai bank SKD yang sama.{" "}
          {size(1) === size(2)
            ? "Setiap paket SKB Kemenimipas berisi " +
              size(1) +
              " soal khusus jabatan"
            : "SKB imigrasi berisi " +
              size(1) +
              " soal khusus dan pemasyarakatan " +
              size(2) +
              " soal khusus"}{" "}
          dan {banks.common} soal bersama tentang etika, administrasi, layanan,
          koordinasi dan analisis laporan. Materi disusun untuk latihan mandiri.
        </p>
        <p>
          Hasil dan waktu setiap formasi disimpan terpisah di browser perangkat
          ini. Sesi yang sudah dimulai terus berjalan saat berpindah menu.
        </p>
      </details>
    </>
  );
}
export function Home({ banks, t, db, menu, open }) {
  const [skd, skb] = db;
  return (
    <>
      <nav className="back">
        <button onClick={menu}>Pilih formasi</button>
        <b>{ministry(t)}</b>
      </nav>
      <div className="hero relative isolate overflow-hidden text-white">
        <Banner />
        <span className="tag">
          CPNS 2026 · {t ? "Kemenimipas" : "Unit Utama"}
        </span>
        <h1>{forms[t]}</h1>
        <p>
          {full(t)}
          {!t && " Republik Indonesia"}
        </p>
      </div>
      <div className="pair">
        {names.map((x, k) => {
          const z = db[k],
            data = z?.rows ?? banks.sets[t][k],
            done = complete(z),
            n = data.length;
          const num = (label) => data.filter((q) => q.topik === label).length;
          const shared = data.filter((q) => q.paket === "bersama").length;
          return (
            <section key={x}>
              <nav>
                <div className="emblem inline-flex items-center gap-[13px]">
                  <i>
                    <Icon name={k ? "chip" : "book"} size={26} />
                  </i>
                  {x}
                </div>
                <span className="weight">
                  {t && k ? "Latihan CAT" : "Bobot " + (k ? 60 : 40) + "%"}
                </span>
              </nav>
              <h2>Seleksi Kompetensi {k ? "Bidang" : "Dasar"}</h2>
              <p>
                {!k
                  ? "Tes Wawasan Kebangsaan (" +
                    num("TWK") +
                    "), Intelegensia Umum (" +
                    num("TIU") +
                    ") dan Karakteristik Pribadi (" +
                    num("TKP") +
                    ")."
                  : t
                    ? n -
                      shared +
                      " soal " +
                      (t === 1 ? "keimigrasian" : "pemasyarakatan") +
                      " dan " +
                      shared +
                      " soal kompetensi bersama."
                    : "Tata kelola SPBE, aplikasi, data, integrasi, infrastruktur, operasi dan keamanan."}
              </p>
              <div className="metrics flex flex-wrap gap-[19px]">
                <span>
                  <Icon name="file" />
                  {n} soal
                </span>
                <span>
                  <Icon name="clock" />
                  {minutes[k]} menit
                </span>
                <span>
                  <Icon name="target" />
                  {n * 5} poin
                </span>
              </div>
              {z && (
                <>
                  <b>
                    {done
                      ? "Skor terakhir " + total(z) + " / " + max(z)
                      : count(z) + " terjawab · waktu terus berjalan"}
                  </b>
                  <progress
                    value={done ? total(z) : count(z)}
                    max={done ? max(z) : n}
                  />
                </>
              )}
              <nav>
                <button className="go" onClick={() => open(k)}>
                  {!z ? "Mulai " + x : done ? "Lihat hasil" : "Lanjutkan " + x}
                </button>
                {z ? (
                  <button onClick={() => open(k, "restart")}>Ulangi</button>
                ) : (
                  <button className="textbtn" onClick={() => open(k, "read")}>
                    Baca kunci
                  </button>
                )}
              </nav>
            </section>
          );
        })}
      </div>
      {t ? (
        <p className="note">
          Simulasi ini hanya mencakup latihan CAT. Tes kesehatan, kesamaptaan
          dan wawancara tidak masuk skor latihan. Periksa ketentuan jabatan di
          portal seleksi Kemenimipas.
        </p>
      ) : (
        db.every(complete) && (
          <section>
            <b>Estimasi gabungan</b>
            <div className="score">
              {(
                (total(skd) / max(skd)) * 40 +
                (total(skb) / max(skb)) * 60
              ).toFixed(2)}{" "}
              / 100
            </div>
            SKD ÷ {max(skd)} × 40 + SKB ÷ {max(skb)} × 60. Hasil latihan tidak
            menentukan peringkat resmi.
          </section>
        )
      )}
      <small>
        Progres tersimpan di browser perangkat ini. Waktu terus berjalan meski
        halaman ditutup.
      </small>
    </>
  );
}
