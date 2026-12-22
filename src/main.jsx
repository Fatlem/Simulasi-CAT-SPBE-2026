import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  fetchBank,
  loadBanks,
  keys,
  restore,
  names,
  fresh,
  timeLeft,
  expired,
} from "./bank";
import { Guide, Icon, Footer } from "./Visuals";
import { Home, Menu } from "./Home";
import { Exam } from "./Exam";
import { Review } from "./Review";
import "./styles.css";

const root = createRoot(document.getElementById("root"));
function initialState(banks) {
  let error = false;
  const history = keys.map((key, t) => {
    try {
      const db = JSON.parse(localStorage.getItem(key)) || [null, null];
      return [0, 1].map((k) => restore(db[k], banks.sets[t][k], t, k));
    } catch {
      error = true;
      return [null, null];
    }
  });
  return { history, error };
}
function App({ banks, initial }) {
  const [history, setHistory] = useState(initial.history),
    [warn, setWarn] = useState(initial.error);
  const [view, setView] = useState("menu"),
    [t, setT] = useState(0),
    [k, setK] = useState(0);
  const [study, setStudy] = useState(null),
    [now, setNow] = useState(Date.now);
  const guide = useRef(null),
    db = history[t],
    z = db[k],
    exam = view === "exam",
    review = view === "review" || view === "read";
  function navigate(next) {
    setView(next);
    window.scrollTo(0, 0);
  }
  function store(mode, session) {
    const next = [...db];
    next[mode] = session;
    setHistory(history.map((x, i) => (i === t ? next : x)));
    try {
      localStorage.setItem(keys[t], JSON.stringify(next));
    } catch {
      setWarn(true);
    }
  }
  function open(mode, intent) {
    if (
      intent === "restart" &&
      !confirm("Ganti progres dan hasil " + names[mode] + " dengan sesi baru?")
    )
      return;
    setK(mode);
    if (intent === "read") {
      setStudy(fresh(banks.sets[t][mode], mode));
      navigate("read");
      return;
    }
    let session =
      intent === "restart" || !db[mode]
        ? fresh(banks.sets[t][mode], mode)
        : db[mode];
    if (!session.done && expired(session))
      session = { ...session, done: true, auto: true };
    store(mode, session);
    setNow(Date.now());
    navigate(session.done ? "review" : "exam");
  }
  function finish(auto) {
    store(k, { ...z, done: true, auto });
    navigate("review");
  }
  function home() {
    navigate("home");
  }
  useLayoutEffect(() => {
    document.body.dataset.mode = exam ? "exam" : review ? "review" : "home";
  }, [view]);
  useEffect(() => {
    if (!exam) return;
    const tick = () => {
      if (expired(z)) finish(true);
      else setNow(Date.now());
    };
    const id = setInterval(tick, 300);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [exam, z]);
  const title = exam
    ? names[k] + " · " + z.rows[z.i].topik
    : review
      ? names[k] + " · Pembahasan"
      : "Simulasi CAT 2026";
  return (
    <>
      <a className="skip" href="#app">
        Ke isi utama
      </a>
      <header>
        <div>
          <img id="appIcon" alt="Simulasi CAT" src="./favicon.svg" />
          <span id="bar">
            {title}
            {!review && <small>Latihan mandiri</small>}
          </span>
          <time
            id="timer"
            className={exam && z.end - now <= 300000 ? "low" : ""}
          >
            {exam ? timeLeft(z.end, now) : null}
          </time>
          <button
            id="guide"
            aria-label="Petunjuk latihan"
            onClick={() => guide.current.showModal()}
          >
            <Icon name="help" />
            <span>Petunjuk</span>
          </button>
        </div>
      </header>
      <Guide dialog={guide} />
      <main>
        <div id="warn" role="status">
          {warn &&
            "Penyimpanan lokal tidak tersedia. Biarkan halaman ini terbuka sampai selesai."}
        </div>
        <div id="app">
          {view === "menu" && (
            <Menu
              banks={banks}
              history={history}
              choose={(i) => {
                setT(i);
                home();
              }}
            />
          )}
          {view === "home" && (
            <Home
              banks={banks}
              t={t}
              db={db}
              menu={() => navigate("menu")}
              open={open}
            />
          )}
          {exam && (
            <Exam
              z={z}
              home={home}
              finish={finish}
              update={(next) => (expired(z) ? finish(true) : store(k, next))}
            />
          )}
          {review && (
            <Review
              t={t}
              k={k}
              z={view === "read" ? study : z}
              read={view === "read"}
              home={home}
            />
          )}
        </div>
        <Footer menu={view === "menu"} track={t} />
      </main>
    </>
  );
}
loadBanks(fetchBank)
  .then((banks) =>
    root.render(<App banks={banks} initial={initialState(banks)} />),
  )
  .catch((error) =>
    root.render(
      <main className="mx-auto max-w-2xl">
        <section role="alert">
          <h1>Bank soal belum bisa dimuat</h1>
          <p>{error.message}</p>
          <button className="go" onClick={() => location.reload()}>
            Coba lagi
          </button>
        </section>
      </main>,
    ),
  );
