import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { abc, count, expired } from "./bank";
import { Icon } from "./Visuals";
export function Exam({ z, update, finish, home }) {
  const [panel, setPanel] = useState(false);
  const grid = useRef(null),
    map = useRef(null);
  const { i, rows, a, f, order } = z,
    q = rows[i],
    n = rows.length,
    answered = count(z),
    flags = f.filter(Boolean).length;
  function go(j) {
    if (j >= 0 && j < n) {
      update({ ...z, i: j });
      setPanel(false);
      window.scrollTo(0, 0);
    }
  }
  function change(key, value) {
    const v = [...z[key]];
    v[i] = value;
    update({ ...z, [key]: v });
  }
  function jump(flag) {
    for (let j = 1; j <= n; j++) {
      const next = (i + j) % n;
      if (flag ? f[next] : a[next] < 0) return go(next);
    }
    alert(flag ? "Tidak ada tanda ragu." : "Semua soal sudah terjawab.");
  }
  function end() {
    if (
      expired(z) ||
      confirm(
        "Akhiri sesi? " +
          (n - answered) +
          " kosong dan " +
          flags +
          " ragu. Jawaban akan dikunci.",
      )
    )
      finish(expired(z));
  }
  useEffect(() => {
    function key(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      if (e.key === "Escape") {
        setPanel(false);
        return;
      }
      const index = abc.indexOf(e.key.toUpperCase());
      if (index >= 0) change("a", index);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === "ArrowRight") go(i + 1);
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });
  useLayoutEffect(() => {
    const el = grid.current,
      cur = el.querySelector(".current");
    if (!el.clientHeight) return;
    if (panel) cur.focus({ preventScroll: true });
    const d = cur.getBoundingClientRect().top - el.getBoundingClientRect().top;
    if (d < 0 || d > el.clientHeight - 50)
      el.scrollTop += d - el.clientHeight / 2;
  }, [panel, i]);
  return (
    <div className="grid">
      <section>
        <nav>
          <b>
            Soal {i + 1} dari {n}
          </b>
          <button
            className={f[i] ? "flag" : ""}
            aria-pressed={f[i]}
            onClick={() => change("f", !f[i])}
          >
            <Icon name="flag" size={16} /> Ragu-ragu
          </button>
        </nav>
        <progress aria-label="Progres" value={answered} max={n} />
        <h1>{q.soal}</h1>
        {order[i].map((j, c) => (
          <button
            key={c}
            className={"opt " + (a[i] === c ? "active" : "")}
            aria-pressed={a[i] === c}
            onClick={() => change("a", c)}
          >
            <strong>{abc[c]}</strong>
            <span>{q.pilihan[j]}</span>
          </button>
        ))}
        <nav>
          <button className="tool" onClick={() => setPanel(true)}>
            {answered} terjawab · {n - answered} kosong
          </button>
          <button className="tool" onClick={() => change("a", -1)}>
            Kosongkan
          </button>
        </nav>
        <nav className="dock">
          <button disabled={!i} onClick={() => go(i - 1)}>
            Sebelumnya
          </button>
          <button
            ref={map}
            id="mapBtn"
            className="mobile"
            aria-label="Daftar nomor soal"
            onClick={() => setPanel(true)}
          >
            <Icon name="grid" />
          </button>
          {i < n - 1 ? (
            <button className="go" onClick={() => go(i + 1)}>
              Selanjutnya
            </button>
          ) : (
            <button className="go" onClick={end}>
              Selesai
            </button>
          )}
        </nav>
      </section>
      <aside id="numbers" ref={grid} className={panel ? "open" : ""}>
        <nav>
          <b>Navigasi soal</b>
          <button
            className="mobile"
            onClick={() => {
              setPanel(false);
              map.current.focus();
            }}
          >
            Tutup
          </button>
          <button onClick={home}>Menu</button>
        </nav>
        <p>
          <small>
            {answered} terjawab · {n - answered} kosong · {flags} ragu
          </small>
        </p>
        <nav>
          <button onClick={() => jump(false)}>Cari kosong</button>
          <button onClick={() => jump(true)}>Cari ragu</button>
        </nav>
        <div className="nums">
          {a.map((v, j) => (
            <button
              key={j}
              className={
                (f[j] ? "flag" : v >= 0 ? "done" : "") +
                (i === j ? " current" : "")
              }
              onClick={() => go(j)}
            >
              {j + 1}
              {f[j] && v < 0 ? "*" : ""}
            </button>
          ))}
        </div>
        <small>
          Hijau terjawab · Putih kosong · Kuning ragu
          <br />* Ragu dan belum dijawab
        </small>
        <hr />
        <button className="go w-full" onClick={end}>
          Akhiri sesi
        </button>
      </aside>
    </div>
  );
}
