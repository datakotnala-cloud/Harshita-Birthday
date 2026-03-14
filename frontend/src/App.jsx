import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import api, { setAuthToken } from "./lib/api";
import Login from "./components/Login";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import ReasonsDeck from "./components/ReasonsDeck";
import Apology from "./components/Apology";
import LoveLetters from "./components/LoveLetters";
import VirtualGift from "./components/VirtualGift";
import Particles from "./components/Particles";

function useReducedMotion() {
  return useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);
}

const SECRET_PHRASE = "sunset"; // update to your shared memory answer
const SECRET_NOTE = `
You found the secret note — the memory we always come back to.

Whenever you need it, close your eyes and remember the way the world felt that night.

Love you forever.
`;

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("hb_token") || "");
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(token));
  const [transition, setTransition] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicBlocked, setMusicBlocked] = useState(false);
  const [hasSong, setHasSong] = useState(null);
  const [eggClicks, setEggClicks] = useState(0);
  const [showEggPrompt, setShowEggPrompt] = useState(false);
  const [eggAnswer, setEggAnswer] = useState("");
  const [eggUnlocked, setEggUnlocked] = useState(false);
  const [eggMessage, setEggMessage] = useState("");

  const reduced = useReducedMotion();

  const headerRef = useRef(null);
  const audioRef = useRef(null);

  const timelineRef = useRef(null);
  const reasonsRef = useRef(null);
  const lettersRef = useRef(null);
  const giftRef = useRef(null);
  const apologyRef = useRef(null);

  useEffect(() => {
    if (!token) {
      setAuthToken("");
      setUser(null);
      setChecking(false);
      return;
    }

    setAuthToken(token);
    let cancelled = false;

    (async () => {
      try {
        const res = await api.get("/api/me");
        if (!cancelled) setUser(res.data?.user || null);
      } catch {
        localStorage.removeItem("hb_token");
        setToken("");
        setUser(null);
      } finally {
        if (!cancelled) setChecking(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  useEffect(() => {
    if (!token || !introDone || musicPlaying || !audioRef.current) return;

    audioRef.current
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => setMusicBlocked(true));
  }, [token, introDone]);

  useEffect(() => {
    const checkExists = async (url, setter) => {
      try {
        const res = await fetch(url, { method: "HEAD" });
        setter(res.ok);
      } catch {
        setter(false);
      }
    };

    checkExists("/music.mp3", setHasSong);
  }, []);

  function onAuthed({ token: t, user: u }) {
    setToken(t);
    setUser(u);
    setIntroDone(false);
    if (!reduced) {
      setTransition(true);
      setTimeout(() => setTransition(false), 1100);
    }
  }

  function logout() {
    localStorage.removeItem("hb_token");
    setAuthToken("");
    setToken("");
    setUser(null);
    setIntroDone(false);
    setMusicPlaying(false);
    setMusicBlocked(false);
  }

  function scrollTo(ref) {
    if (!ref?.current) return;
    const offset = headerRef.current?.offsetHeight ?? 92;
    const top = ref.current.getBoundingClientRect().top + window.pageYOffset - offset - 12;
    window.scrollTo({ top, behavior: "smooth" });
  }

  const handleEggClick = () => {
    setEggClicks((prev) => {
      const next = prev + 1;
      if (next >= 6) setShowEggPrompt(true);
      return next;
    });
  };

  const attemptEggUnlock = () => {
    if (eggAnswer.trim().toLowerCase() === SECRET_PHRASE) {
      setEggUnlocked(true);
      setEggMessage("You found the secret note! 💌");
    } else {
      setEggMessage("Almost — try remembering that special moment.");
    }
  };

  const resetEgg = () => {
    setEggClicks(0);
    setShowEggPrompt(false);
    setEggAnswer("");
    setEggUnlocked(false);
    setEggMessage("");
  };

  const toggleMusic = () => {
    if (!audioRef.current || hasSong === false) return;
    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
      return;
    }

    audioRef.current
      .play()
      .then(() => {
        setMusicPlaying(true);
        setMusicBlocked(false);
      })
      .catch(() => setMusicBlocked(true));
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 grid place-items-center">
        <div className="glass rounded-2xl px-5 py-4 text-gray-700 shadow-lg">Loading…</div>
      </div>
    );
  }

  if (!token || !user) {
    return <Login onAuthed={onAuthed} />;
  }

  if (!introDone) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
        <div className="max-w-3xl w-full space-y-6 text-center">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-white/60">For Harshuu</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-white">
              Before your surprise, a little moment together
            </h1>
            <p className="text-sm sm:text-base text-white/70">
              Let this play through once — when it ends, your whole birthday world will open up.
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black">
            <video
              className="w-full h-auto max-h-[70vh] object-contain bg-black"
              src="/intro.mp4"
              autoPlay
              playsInline
              controls
              onEnded={() => setIntroDone(true)}
            />
          </div>

          <div className="flex flex-col items-center gap-2 text-xs text-white/70">
            <p>
            <span className="font-mono text-white/90">“Developer ko pyaar karne ke fayde"</span>{" "}
              <span className="font-mono text-white/90"></span>.
            </p>
            <button
              type="button"
              onClick={() => setIntroDone(true)}
              className="mt-1 inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-1.5 text-[11px] font-medium text-white hover:bg-white/10"
            >
              Skip video
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 text-gray-800">
      <Particles className="z-[1]" />

      <audio
        ref={audioRef}
        src="/music.mp3"
        preload="auto"
        loop
        onError={() => setHasSong(false)}
      />

      <header ref={headerRef} className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between gap-6 rounded-2xl bg-white/70 px-5 py-3 shadow-sm backdrop-blur">
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-white"
              onClick={handleEggClick}
            >
              <span className="text-pink-500">♥</span>
              <span>Harshuu</span>
            </button>

            <nav className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMusic}
                disabled={hasSong === false || hasSong === null}
                className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-medium text-gray-700 shadow-sm hover:bg-white disabled:opacity-50"
              >
                <span className={musicPlaying ? "text-pink-500" : "text-gray-400"}>♪</span>
                <span className="hidden sm:inline">
                  {hasSong === false ? "Add music.mp3" : musicPlaying ? "Pause music" : "Play music"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollTo(timelineRef)}
                className="rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-white/70"
              >
                Timeline
              </button>
              <button
                type="button"
                onClick={() => scrollTo(reasonsRef)}
                className="rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-white/70"
              >
                Reasons
              </button>
              <button
                type="button"
                onClick={() => scrollTo(lettersRef)}
                className="rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-white/70"
              >
                Letters
              </button>
              <button
                type="button"
                onClick={() => scrollTo(giftRef)}
                className="rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-white/70"
              >
                Gifts
              </button>
              <button
                type="button"
                onClick={() => scrollTo(apologyRef)}
                className="rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-white/70"
              >
                Sorry
              </button>
              <button
                onClick={logout}
                className="rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-white/70"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <Hero
          user={user}
          onScrollToTimeline={() => scrollTo(timelineRef)}
          musicPlaying={musicPlaying}
          musicBlocked={musicBlocked}
          hasSong={hasSong}
          onToggleMusic={toggleMusic}
        />

        <Timeline innerRef={timelineRef} />
        <ReasonsDeck innerRef={reasonsRef} />
        <LoveLetters innerRef={lettersRef} />
        <VirtualGift innerRef={giftRef} />
        <Apology innerRef={apologyRef} />

        <footer className="relative bg-gradient-to-br from-slate-100 via-gray-100 to-zinc-100 text-gray-600 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-3xl bg-white/70 p-8 md:p-10 shadow-lg backdrop-blur border border-white/30">
              <div className="font-serif text-gray-800 text-2xl mb-2">Happy Birthday, Harshuu.</div>
              <div className="text-gray-600 text-lg">Eight years down — a lifetime to go.</div>
              <div className="mt-6 text-sm text-gray-500">Built with love • React • Tailwind • Framer Motion • Express</div>
            </div>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {transition ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="fixed inset-0 z-[70] bg-white"
          />
        ) : null}

        {showEggPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"
            >
              <h2 className="text-xl font-semibold text-gray-800">Secret memory unlocked</h2>
              <p className="mt-2 text-sm text-gray-600">
                Type the shared memory answer to reveal your secret note.
              </p>

              <input
                value={eggAnswer}
                onChange={(e) => setEggAnswer(e.target.value)}
                className="mt-4 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-pink-400 focus:outline-none"
                placeholder="Your shared memory..."
              />

              {eggMessage ? (
                <div className="mt-4 rounded-2xl bg-rose-50 border border-rose-200 p-3 text-sm text-rose-700">
                  {eggMessage}
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  onClick={attemptEggUnlock}
                  className="flex-1 rounded-2xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-pink-600"
                >
                  Unlock note
                </button>
                <button
                  onClick={() => setShowEggPrompt(false)}
                  className="rounded-2xl bg-white border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
              </div>

              {eggUnlocked ? (
                <div className="mt-6 rounded-2xl bg-rose-50 p-5 text-sm text-gray-800">
                  <pre className="whitespace-pre-wrap">{SECRET_NOTE}</pre>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={resetEgg}
                      className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50"
                    >
                      Hide
                    </button>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

