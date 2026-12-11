import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";
import createSeededRandom from "../utils/createSeededRandom";

const giftWebsite = "https://jai-janardan-auto-backup.vercel.app/";

/* ------------------------------------------------------------------
   Small helper: a real 3D cube made of six CSS faces.
   All sizes are in "em" so the whole scene scales with the screen.
------------------------------------------------------------------- */
function Cube({ w, h, d, bg, ribbon = true, topInset = 0 }) {
  const base = "translate(-50%,-50%)";
  const faces = [
    { k: "front", W: w, H: h, t: `${base} translateZ(${d / 2}em)`, v: true },
    { k: "back", W: w, H: h, t: `${base} rotateY(180deg) translateZ(${d / 2}em)`, v: true },
    { k: "right", W: d, H: h, t: `${base} rotateY(90deg) translateZ(${w / 2}em)`, v: true },
    { k: "left", W: d, H: h, t: `${base} rotateY(-90deg) translateZ(${w / 2}em)`, v: true },
    { k: "top", W: w, H: d, t: `${base} rotateX(90deg) translateZ(${h / 2 - topInset}em)`, cross: true },
    { k: "bottom", W: w, H: d, t: `${base} rotateX(-90deg) translateZ(${h / 2}em)` },
  ];
  return (
    <>
      {faces.map((f) => (
        <div
          key={f.k}
          className="gf-face"
          style={{
            width: `${f.W}em`,
            height: `${f.H}em`,
            transform: f.t,
            background: bg[f.k],
          }}
        >
          {ribbon && f.v && <span className="gf-strip gf-strip-v" />}
          {ribbon && f.cross && (
            <>
              <span className="gf-strip gf-strip-v" />
              <span className="gf-strip gf-strip-h" />
            </>
          )}
        </div>
      ))}
    </>
  );
}

const PAPER = "repeating-linear-gradient(45deg, rgba(255,255,255,.04) 0 1px, transparent 1px 3px)";

const bodyBg = {
  front: `${PAPER}, linear-gradient(165deg,#e2597f,#b53860)`,
  right: `${PAPER}, linear-gradient(165deg,#b0335a,#85213f)`,
  left: `${PAPER}, linear-gradient(165deg,#f07a9b,#cb476d)`,
  back: "#8e2649",
  bottom: "#5c1530",
  top: "radial-gradient(circle at 50% 50%, #fffaf0 0%, #ffe3a0 35%, #ff9db6 80%)",
};
const lidBg = {
  front: `${PAPER}, linear-gradient(165deg,#ee6d90,#c5456b)`,
  right: `${PAPER}, linear-gradient(165deg,#bf3d65,#932a4c)`,
  left: `${PAPER}, linear-gradient(165deg,#fa88a7,#d9577b)`,
  back: "#a02e55",
  bottom: "#6e1b38",
  top: `${PAPER}, linear-gradient(135deg,#ff9ab6,#e0597f)`,
};

/* Satin bow, drawn once and used on crossed planes for volume */
function BowSVG() {
  return (
    <svg viewBox="0 0 100 70" width="100%" height="100%">
      <defs>
        <linearGradient id="bw-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset="0.5" stopColor="#e9c47f" />
          <stop offset="1" stopColor="#b98640" />
        </linearGradient>
        <linearGradient id="bw-d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c99a52" />
          <stop offset="1" stopColor="#8f6428" />
        </linearGradient>
      </defs>
      {[false, true].map((m) => (
        <g key={String(m)} transform={m ? "translate(100 0) scale(-1 1)" : undefined}>
          <path d="M46 44 L26 68 L38 65 L49 52 Z" fill="url(#bw-d)" />
          <path d="M50 40 C30 4,2 10,7 35 C11 56,36 54,50 40 Z" fill="url(#bw-g)" />
          <path d="M48 38 C34 18,17 20,19 33 C21 44,38 44,48 38 Z" fill="rgba(120,70,20,.35)" />
          <path d="M14 24 C20 14,32 14,40 22" stroke="rgba(255,255,255,.7)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx="50" cy="41" rx="9.5" ry="8.5" fill="url(#bw-g)" />
      <ellipse cx="47" cy="38" rx="4" ry="2.6" fill="rgba(255,255,255,.65)" />
    </svg>
  );
}

const PAPER_COLORS = ["#f6d9a0", "#ff8fab", "#fff1d0", "#ffc2d1", "#d9b8ff", "#e9bf7a"];

function Gift({ onContinue, name = "you" }) {
  const [opened, setOpened] = useState(false);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();

  const sky = useMemo(
    () => {
      const random = createSeededRandom(19);
      return Array.from({ length: mobile ? 24 : 60 }, (_, i) => ({
        id: i,
        left: random() * 100,
        top: random() * 100,
        size: random() * 2 + 1,
        delay: random() * 6,
        dur: 3 + random() * 4,
      }));
    },
    [mobile]
  );

  /* paper confetti that shoots up, then drifts down with gravity */
  const confetti = useMemo(
    () => {
      const random = createSeededRandom(29);
      return Array.from({ length: mobile ? 22 : 44 }, (_, i) => ({
        id: i,
        heart: i % 9 === 0,
        dx: (random() - 0.5) * 300,
        up: 120 + random() * 170,
        fall: 40 + random() * 190,
        w: 6 + random() * 6,
        h: 10 + random() * 9,
        color: PAPER_COLORS[i % PAPER_COLORS.length],
        spinX: 360 + random() * 720,
        spinZ: (random() - 0.5) * 720,
        dur: 2.6 + random() * 1.6,
        delay: 0.25 + random() * 0.25,
      }));
    },
    [mobile]
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,300;1,9..144,400&family=Caveat:wght@500;600&display=swap');

        .gf {
          --night: #0b0a22;
          --dusk: #241446;
          --rose: #ff8fab;
          --gold: #f6d9a0;
          --ink: #f7efe6;
          --mist: #b9aecb;
          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: max(28px, env(safe-area-inset-top)) 22px max(28px, env(safe-area-inset-bottom));
          overflow: hidden;
          color: var(--ink);
          font-family: "Fraunces", Georgia, serif;
          background:
            radial-gradient(ellipse 90% 55% at 50% 100%, rgba(255,143,171,.3), transparent 70%),
            radial-gradient(ellipse 90% 60% at 50% 0%, var(--dusk), transparent 70%),
            var(--night);
        }

        .gf-sky { position: absolute; inset: 0; pointer-events: none; }
        .gf-dot {
          position: absolute; border-radius: 50%; background: #fff;
          animation: gf-twinkle ease-in-out infinite;
        }
        @keyframes gf-twinkle {
          0%, 100% { opacity: .15; transform: scale(.8); }
          50%      { opacity: .9;  transform: scale(1.2); }
        }

        .gf-inner {
          position: relative; z-index: 1;
          width: 100%; max-width: 440px;
          display: flex; flex-direction: column; align-items: center;
          text-align: center;
        }

        .gf-hand {
          font-family: "Caveat", cursive;
          font-weight: 500; font-size: 25px;
          color: var(--rose); line-height: 1.2;
        }
        .gf-title {
          font-weight: 300; font-style: italic;
          font-size: clamp(34px, 10vw, 54px);
          line-height: 1.12; letter-spacing: -.015em;
          margin: 8px 0 0;
        }
        .gf-text {
          font-weight: 300; font-size: 17px; line-height: 1.75;
          color: var(--mist);
          margin: 14px auto 0; max-width: 360px;
        }

        /* ---------- 3D stage (1em = 1% of stage width) ---------- */
        .gf-stage {
          position: relative;
          width: min(300px, 80vw);
          font-size: min(3px, .8vw);
          aspect-ratio: 1 / 1;
          margin: 14px 0 4px;
          perspective: 110em;
        }
        .gf-origin {
          position: absolute; left: 50%; top: 66%;
          width: 0; height: 0;
          transform-style: preserve-3d;
        }
        .gf-spin, .gf-float, .gf-lidwrap, .gf-lid, .gf-part {
          position: absolute; left: 0; top: 0; width: 0; height: 0;
          transform-style: preserve-3d;
        }
        .gf-face {
          position: absolute; left: 50%; top: 50%;
          border: 1px solid rgba(255,255,255,.12);
          backface-visibility: visible;
          overflow: hidden;
        }
        .gf-strip {
          position: absolute;
          background: linear-gradient(90deg,#b98640 0%,#e9c47f 22%,#fff4d6 48%,#e9c47f 72%,#a87430 100%);
          box-shadow: inset 0 0 0 1px rgba(90,55,15,.25);
        }
        .gf-strip-v { left: 50%; top: 0; width: 15%; height: 100%; transform: translateX(-50%); }
        .gf-strip-h {
          left: 0; top: 50%; width: 100%; height: 15%; transform: translateY(-50%);
          background: linear-gradient(180deg,#b98640 0%,#e9c47f 22%,#fff4d6 48%,#e9c47f 72%,#a87430 100%);
        }
        .gf-bowplane {
          position: absolute; left: -17em; top: -23em;
          width: 34em; height: 24em;
          filter: drop-shadow(0 .6em .6em rgba(60,10,30,.35));
        }

        .gf-shadow {
          position: absolute; left: 50%; top: 90%;
          width: 62em; height: 12em;
          margin-left: -31em;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(0,0,0,.65), transparent 70%);
          filter: blur(.8em);
          pointer-events: none;
        }

        .gf-beam {
          position: absolute; left: 50%; top: 18%;
          width: 40em; height: 50em; margin-left: -20em;
          background: linear-gradient(to top, rgba(255,230,160,.85), rgba(255,200,170,.25) 60%, transparent);
          clip-path: polygon(34% 100%, 66% 100%, 100% 0, 0 0);
          filter: blur(.7em);
          mix-blend-mode: screen;
          pointer-events: none;
        }
        .gf-rays {
          position: absolute; left: 50%; top: 52%;
          width: 170%; aspect-ratio: 1; margin-left: -85%; margin-top: -85%;
          border-radius: 50%;
          background: repeating-conic-gradient(from 0deg, rgba(255,226,160,.22) 0 6deg, transparent 6deg 18deg);
          -webkit-mask-image: radial-gradient(circle, #000 0%, transparent 62%);
                  mask-image: radial-gradient(circle, #000 0%, transparent 62%);
          mix-blend-mode: screen;
          pointer-events: none;
        }
        .gf-halo {
          position: absolute; left: 50%; top: 52%;
          width: 150%; aspect-ratio: 1; margin-left: -75%; margin-top: -75%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(246,217,160,.5), rgba(255,143,171,.2) 40%, transparent 68%);
          pointer-events: none;
        }
        .gf-flash {
          position: absolute; left: 50%; top: 56%;
          width: 140%; aspect-ratio: 1; margin-left: -70%; margin-top: -70%;
          border-radius: 50%;
          background: radial-gradient(circle, #fff 0%, rgba(255,236,190,.8) 30%, transparent 65%);
          pointer-events: none; z-index: 5;
        }

        .gf-heartwrap {
          position: absolute; left: 50%; top: 66%;
          width: 0; height: 0; z-index: 4;
          perspective: 60em;
        }
        .gf-heartsvg {
          display: block;
          margin-left: -11em; margin-top: -11em;
          width: 22em; height: 22em;
          filter: drop-shadow(0 0 2.4em rgba(255,100,140,.85));
        }

        .gf-hit {
          position: absolute; inset: 0; z-index: 6;
          background: none; border: none; padding: 0; cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          border-radius: 16px;
        }
        .gf-hit:disabled { cursor: default; pointer-events: none; }
        .gf-hit:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }

        .gf-paper {
          position: absolute; left: 50%; top: 56%;
          pointer-events: none; z-index: 5;
          box-shadow: inset 0 0 0 1px rgba(255,255,255,.25);
        }
        .gf-tap {
          font-family: "Caveat", cursive;
          font-size: 24px; color: var(--gold); min-height: 30px;
        }

        /* ---------- buttons ---------- */
        .gf-actions {
          width: 100%;
          display: flex; flex-direction: column; align-items: center;
          gap: 10px; margin-top: 26px;
        }
        .gf-btn {
          width: 100%; max-width: 320px; min-height: 54px;
          display: inline-flex; align-items: center; justify-content: center;
          font-family: "Fraunces", Georgia, serif;
          font-size: 17px; font-weight: 500;
          border-radius: 999px; cursor: pointer; text-decoration: none;
          border: 1px solid transparent;
          -webkit-tap-highlight-color: transparent;
        }
        .gf-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .gf-primary {
          color: #2a1130;
          background: linear-gradient(135deg, var(--gold), var(--rose));
          box-shadow: 0 10px 32px rgba(255,143,171,.38);
        }
        .gf-ghost {
          background: transparent; color: var(--mist);
          border-color: rgba(185,174,203,.35); font-weight: 300;
        }
        .gf-foot {
          font-family: "Caveat", cursive;
          font-size: 21px; color: rgba(185,174,203,.75); margin-top: 26px;
        }

        @media (min-width: 700px) {
          .gf-inner { max-width: 520px; }
          .gf-text { font-size: 18px; }
        }
        @media (max-height: 680px) {
          .gf-stage { width: min(220px, 58vw); font-size: min(2.2px, .58vw); margin: 4px 0 0; }
          .gf-actions { margin-top: 14px; }
        }
        @media (max-width: 600px) {
          .gf-beam { filter: none; mix-blend-mode: normal; }
          .gf-shadow { filter: blur(.35em); }
          .gf-bowplane, .gf-heartsvg { filter: none; }
          .gf-hit { touch-action: manipulation; }
        }
        @media (prefers-reduced-motion: reduce) {
          .gf *, .gf::after {
            animation: none !important;
            transition-duration: .01ms !important;
          }
          .gf-dot { opacity: .5; }
        }
      `}</style>

      <section className="gf">
        <div className="gf-sky" aria-hidden="true">
          {sky.map((s) => (
            <span
              key={s.id}
              className="gf-dot"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.dur}s`,
              }}
            />
          ))}
        </div>

        <div className="gf-inner">
          {/* ---------- headline ---------- */}
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="head-closed"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8 }}
              >
                <div className="gf-hand">one more thing, {name}</div>
                <h1 className="gf-title">There's a gift waiting for you.</h1>
              </motion.div>
            ) : (
              <motion.div
                key="head-open"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7 }}
              >
                <div className="gf-hand">happy birthday</div>
                <h1 className="gf-title">I made this for you.</h1>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ---------- the 3D gift ---------- */}
          <div className="gf-stage">
            <motion.div
              className="gf-halo"
              initial={false}
              animate={
                reduce
                  ? { opacity: opened ? 0.75 : 0.25, scale: opened ? 1 : 0.8 }
                  : mobile
                    ? { opacity: opened ? 0.8 : 0.25, scale: opened ? 1 : 0.8 }
                    : { opacity: opened ? [0.6, 1, 0.75] : 0.25, scale: opened ? 1 : 0.8 }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : opened && !mobile
                  ? { duration: 3, repeat: Infinity, repeatType: "reverse" }
                  : { duration: 1 }
              }
            />
            {opened && (
              <motion.div
                className="gf-rays"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: reduce ? 0 : mobile ? 24 : 360 }}
                transition={{
                  opacity: { duration: 1, delay: 0.3 },
                  rotate: { duration: mobile ? 90 : 40, repeat: mobile || reduce ? 0 : Infinity, ease: "linear" },
                }}
              />
            )}

            <div className="gf-shadow" />

            {/* the box */}
            <div className="gf-origin">
              <motion.div
                className="gf-float"
                animate={
                  reduce || opened
                    ? { y: "0em" }
                    : mobile
                      ? { y: ["0em", "-1em", "0em"] }
                      : { y: ["0em", "-2.2em", "0em"] }
                }
                transition={
                  reduce || opened
                    ? { duration: 0.4 }
                    : { duration: mobile ? 4.5 : 3.2, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <motion.div
                  className="gf-spin"
                  style={{ rotateX: -22 }}
                  animate={
                    opened || reduce
                      ? { rotateY: -22 }
                      : mobile
                        ? { rotateY: [-28, -22, -28] }
                        : { rotateY: [-36, -14, -36] }
                  }
                  transition={
                    opened || reduce
                      ? { duration: 1 }
                      : { duration: mobile ? 14 : 9, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  {/* body */}
                  <div className="gf-part" style={{ transform: "translateY(8em)" }}>
                    <Cube w={40} h={30} d={40} bg={bodyBg} topInset={2.5} />
                  </div>

                  {/* lid + bow */}
                  <div className="gf-lidwrap" style={{ transform: "translateY(-12em)" }}>
                    <motion.div
                      className="gf-lid"
                      initial={false}
                      animate={
                        opened
                          ? {
                              y: ["0em", "-26em", "-70em"],
                              x: ["0em", "6em", "58em"],
                              rotateZ: [0, -6, 32],
                              rotateX: [0, 8, 26],
                              opacity: [1, 1, 0],
                            }
                          : { y: "0em", x: "0em", rotateZ: 0, rotateX: 0, opacity: 1 }
                      }
                      transition={{ duration: 1.5, ease: "easeInOut", times: [0, 0.3, 1] }}
                    >
                      <div className="gf-part">
                        <Cube w={44} h={10} d={44} bg={lidBg} />
                      </div>
                      {/* bow: crossed planes sitting on the lid */}
                      <div className="gf-part" style={{ transform: "translateY(-5em)" }}>
                        <div className="gf-bowplane" style={{ transform: "translateZ(0.1em)" }}>
                          <BowSVG />
                        </div>
                        <div className="gf-bowplane" style={{ transform: "rotateY(90deg)" }}>
                          <BowSVG />
                        </div>
                        <div className="gf-bowplane" style={{ transform: "rotateY(45deg) scale(.82)" }}>
                          <BowSVG />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* light pouring out of the box */}
            {opened && (
              <motion.div
                className="gf-beam"
                initial={{ opacity: 0, scaleY: 0.2 }}
                animate={{ opacity: [0, 1, 0.7], scaleY: [0.2, 1, 1] }}
                style={{ originY: 1 }}
                transition={{ duration: 1.6, delay: 0.25 }}
              />
            )}

            {/* white flash as the lid comes off */}
            {opened && (
              <motion.div
                className="gf-flash"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.85, 0], scale: [0.4, 1, 1.2] }}
                transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              />
            )}

            {/* glossy heart, spinning like a jewel */}
            {opened && (
              <div className="gf-heartwrap">
                <motion.div
                  initial={{ y: "-8em", scale: 0.2, opacity: 0 }}
                  animate={{ y: "-40em", scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.5, ease: [0.2, 0.8, 0.3, 1] }}
                >
                  <motion.div
                    animate={
                      reduce
                        ? { y: "0em" }
                        : mobile
                          ? { y: ["0em", "-1.2em", "0em"] }
                          : { y: ["0em", "-2.4em", "0em"] }
                    }
                    transition={{ duration: mobile ? 4.5 : 3, repeat: reduce ? 0 : Infinity, ease: "easeInOut", delay: 2 }}
                  >
                    <motion.div
                      animate={{ rotateY: reduce ? 0 : 360 }}
                      transition={{ duration: mobile ? 12 : 7, repeat: reduce ? 0 : Infinity, ease: "linear" }}
                    >
                      <svg className="gf-heartsvg" viewBox="0 0 24 24" aria-hidden="true">
                        <defs>
                          <radialGradient id="gh-fill" cx="35%" cy="30%" r="85%">
                            <stop offset="0" stopColor="#ffb3c6" />
                            <stop offset="0.45" stopColor="#ef3f72" />
                            <stop offset="1" stopColor="#a8173f" />
                          </radialGradient>
                        </defs>
                        <path
                          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                          fill="url(#gh-fill)"
                        />
                        <path
                          d="M5.2 8.2c.2-1.8 1.6-3.1 3.3-3.1"
                          stroke="rgba(255,255,255,.85)"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            )}

            {/* paper confetti */}
            {opened &&
              confetti.map((p) => (
                <motion.span
                  key={p.id}
                  className="gf-paper"
                  style={{
                    width: p.heart ? 14 : p.w,
                    height: p.heart ? 14 : p.h,
                    background: p.heart ? "transparent" : p.color,
                    color: p.color,
                    fontSize: 16,
                    lineHeight: "14px",
                  }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: [0, p.dx * 0.6, p.dx],
                    y: [0, -p.up, p.fall],
                    rotateX: [0, p.spinX],
                    rotateZ: [0, p.spinZ],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: p.dur,
                    delay: p.delay,
                    ease: "easeOut",
                    times: [0, 0.35, 1],
                  }}
                  aria-hidden="true"
                >
                  {p.heart ? "♥" : null}
                </motion.span>
              ))}

            {/* big tap target */}
            <button
              className="gf-hit"
              onClick={() => setOpened(true)}
              disabled={opened}
              aria-label={opened ? "Gift opened" : "Tap to open your gift"}
            />
          </div>

          {/* ---------- text + actions ---------- */}
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="body-closed"
                style={{ width: "100%" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="gf-tap">tap the box</div>
                <p className="gf-text">
                  It's not something I bought. It's something I made, just for you.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="body-open"
                style={{ width: "100%" }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.5 }}
              >
                <p className="gf-text">
                  Every line of this is my time, my effort and a lot of thinking
                  about you. I hope it makes you smile.
                </p>

                <div className="gf-actions">
                  <motion.a
                    className="gf-btn gf-primary"
                    href={giftWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.96 }}
                  >
                    Open your gift
                  </motion.a>
                  <motion.button
                    className="gf-btn gf-ghost"
                    onClick={onContinue}
                    whileTap={{ scale: 0.96 }}
                  >
                    Read my last message
                  </motion.button>
                </div>

                <div className="gf-foot">made by hand, just for you</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

export default Gift;