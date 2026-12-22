const paths = {
  book: "M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",
  chip: "M5 5H19V19H5ZM9 9H15V15H9ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22",
  clock: "M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14",
  file: "M5 2H15L20 7V22H5ZM14 2V8H20M9 12H16M9 16H14",
  target:
    "M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 12h.1",
  flag: "M5 22V3Q9 1 13 3T21 3V14Q17 16 13 14T5 14",
  grid: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
  help: "M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 12Q12 12 12 14M12 17H12.1",
};
export function Icon({ name, size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Banner() {
  return (
    <svg aria-hidden="true" viewBox="0 0 620 260" preserveAspectRatio="none">
      <defs>
        <linearGradient id="wave">
          <stop stopColor="#62acff" stopOpacity="0" />
          <stop offset=".6" stopColor="#589bfc" stopOpacity=".65" />
          <stop offset="1" stopColor="#91dcff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 29 }, (_, j) => (
        <path
          key={j}
          d={
            "M0 " +
            (240 + j * 4) +
            " C240 " +
            (245 - j * 8) +
            " 290 " +
            (-90 + j * 14) +
            " 650 " +
            (82 + j * 6)
          }
          stroke="url(#wave)"
          strokeWidth="1.25"
          fill="none"
        />
      ))}
    </svg>
  );
}
export function Guide({ dialog }) {
  return (
    <dialog ref={dialog}>
      <h2>Petunjuk latihan</h2>
      <ol>
        <li>
          Pilih formasi lalu mulai satu sesi dan pilih jawaban A–E. Waktu
          berjalan terus, termasuk saat keluar ke menu.
        </li>
        <li>
          Di HP, ketuk tombol kotak-kotak di bawah untuk berpindah nomor atau
          mengakhiri sesi. Di komputer, gunakan tombol A–E atau panah kiri dan
          kanan.
        </li>
        <li>
          Tandai soal yang ingin ditinjau. Jawaban bertanda ragu tetap dihitung.
        </li>
        <li>
          TWK, TIU dan SKB bernilai 5 jika benar dan 0 jika salah. TKP bernilai
          1–5. Jawaban kosong bernilai 0.
        </li>
        <li>
          Pembahasan dibuka setelah sesi selesai. Baca kunci tersedia sebelum
          memulai untuk belajar tanpa timer.
        </li>
        <li>
          Gunakan satu tab di browser yang sama. Progres tidak berpindah
          otomatis dari laptop ke HP.
        </li>
      </ol>
      <form method="dialog">
        <button className="go">Tutup petunjuk</button>
      </form>
    </dialog>
  );
}
function References() {
  return (
    <>
      <a href="https://kemenimipas.go.id/" target="_blank">
        Kemenimipas
      </a>{" "}
      ·{" "}
      <a href="https://seleksicasn.kemenimipas.go.id/" target="_blank">
        Seleksi CASN
      </a>{" "}
      ·{" "}
      <a target="_blank" href="https://bogor.imigrasi.go.id/undang-undang/">
        Keimigrasian
      </a>{" "}
      ·{" "}
      <a
        target="_blank"
        href="https://peraturan.bpk.go.id/Download/213197/UU%20Nomor%2022%20Tahun%202022.pdf"
      >
        UU Pemasyarakatan
      </a>
    </>
  );
}
export function Footer({ menu, track }) {
  return (
    <footer>
      {menu ? (
        <>
          Simulasi independen tanpa afiliasi pemerintah. Logo dan rujukan ·{" "}
          <a href="https://casn.kemenkum.go.id/" target="_blank">
            Kemenkum
          </a>{" "}
          · <References />
        </>
      ) : track ? (
        <>
          Latihan independen. Bobot TKP dan sebaran topik SKB adalah perkiraan
          latihan. Rujukan · <References />
        </>
      ) : (
        <>
          Simulasi independen, tanpa afiliasi dengan BKN atau Kemenkum.{" "}
          <a
            href="https://casn.kemenkum.go.id/assets/img/logo-kemenkum.png"
            target="_blank"
          >
            Logo Pengayoman
          </a>{" "}
          dari portal CASN Kemenkum. Soal orisinal dan bobot opsi TKP bersifat
          simulasi. Tampilan, urutan, dan sebaran topik SKB dapat berbeda dari
          ujian resmi.
          <br />
          Rujukan &nbsp;{" "}
          <a
            target="_blank"
            href="https://casn.kemenkum.go.id/download/1#page=6"
          >
            Format seleksi Kemenkum
          </a>{" "}
          ·{" "}
          <a target="_blank" href="https://jfpemdi.go.id/">
            Tugas Penatik SPBE
          </a>{" "}
          ·{" "}
          <a
            target="_blank"
            href="https://jdih.bpkp.go.id/dokumen/data_dokumen/Perpres%20Nomor%2095%20Tahun%202018.pdf"
          >
            Perpres 95/2018
          </a>{" "}
          ·{" "}
          <a
            target="_blank"
            href="https://peraturan.bpk.go.id/Download/284087/Perpres%20Nomor%20132%20Tahun%202022.pdf"
          >
            Perpres 132/2022
          </a>
        </>
      )}
    </footer>
  );
}
