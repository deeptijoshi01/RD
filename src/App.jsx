import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";

import Loader from "./components/Loader";
import Welcome from "./components/Welcome";
import Apology from "./components/Apology";
import Letter from "./components/Letter";
import Reasons from "./components/Reasons";
import Gift from "./components/Gift";
import useIsMobile from "./hooks/useIsMobile";
import createSeededRandom from "./utils/createSeededRandom";

import "./App.css";

/* =====================================================
   FINAL PAGE  —  "Midnight Aurora" theme
   (everything lives inside App.jsx)
   ===================================================== */

const FP_LINES = [
  "I hope this year brings you endless happiness, success, peace and everything you've been wishing for.",
  "Keep smiling, keep growing and never stop being the wonderful person you are.",
];

const FP_PALETTE = ["#ff6ec7", "#7df9ff", "#ffd36e", "#b388ff", "#ffffff", "#ff9bd6"];
const TITLE = "Happy Birthday!";
const TITLE_COLORS = ["#ff9bd6", "#ffd36e", "#7df9ff", "#b388ff", "#ff6ec7"];

const FP_CSS = `
.fp-page{position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(160deg,#0b0720 0%,#1a0b3b 55%,#2a0f4d 100%);padding:24px;box-sizing:border-box;cursor:pointer}

/* aurora blobs */
.fp-blob{position:absolute;border-radius:50%;filter:blur(90px);opacity:.38;pointer-events:none}
.fp-blob.b1{width:520px;height:520px;background:#ff6ec7;top:-140px;left:-120px;animation:fpDrift1 14s ease-in-out infinite alternate}
.fp-blob.b2{width:480px;height:480px;background:#7d5cff;bottom:-160px;right:-100px;animation:fpDrift2 17s ease-in-out infinite alternate}
.fp-blob.b3{width:380px;height:380px;background:#2fd8ff;top:35%;left:55%;opacity:.25;animation:fpDrift3 20s ease-in-out infinite alternate}
@keyframes fpDrift1{to{transform:translate(260px,180px) scale(1.25)}}
@keyframes fpDrift2{to{transform:translate(-300px,-160px) scale(1.2)}}
@keyframes fpDrift3{to{transform:translate(-340px,120px) scale(.8)}}

/* stars */
.fp-star-dot{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;pointer-events:none;animation:fpTwinkle 3s ease-in-out infinite}
@keyframes fpTwinkle{0%,100%{opacity:.1;transform:scale(.6)}50%{opacity:1;transform:scale(1.5)}}

.fp-confetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:6}
.fp-sparkle{position:absolute;pointer-events:none;user-select:none}

/* balloons */
.fp-balloon{position:absolute;bottom:-160px;z-index:1;pointer-events:none;animation:fpRise linear infinite}
.fp-balloon i{display:block;border-radius:50% 50% 48% 48%;box-shadow:inset -8px -10px 18px rgba(0,0,0,.22),inset 6px 8px 14px rgba(255,255,255,.35)}
.fp-balloon b{display:block;width:1px;height:70px;margin:0 auto;background:rgba(255,255,255,.35)}
@keyframes fpRise{0%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(24px,-30vh) rotate(4deg)}50%{transform:translate(-18px,-65vh) rotate(-4deg)}75%{transform:translate(20px,-100vh) rotate(4deg)}100%{transform:translate(0,-135vh) rotate(0)}}

/* card */
.fp-wrap{position:relative;z-index:3;width:min(850px,100%)}
.fp-card{padding:60px 48px;text-align:center;box-sizing:border-box;background:rgba(255,255,255,.06);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.18);border-radius:22px;animation:fpBob 6s ease-in-out infinite,fpGlow 4s ease-in-out infinite alternate}
@keyframes fpBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes fpGlow{0%{box-shadow:0 0 40px rgba(255,110,199,.28),0 30px 80px rgba(0,0,0,.5)}100%{box-shadow:0 0 70px rgba(125,249,255,.3),0 30px 80px rgba(0,0,0,.5)}}

.fp-small{display:block;font-size:13px;letter-spacing:.45em;color:#ff9bd6;font-weight:600;margin-bottom:28px;animation:fpPulseText 3s ease-in-out infinite}
@keyframes fpPulseText{50%{color:#7df9ff;letter-spacing:.5em}}

.fp-title{font-family:Georgia,"Times New Roman",serif;font-size:clamp(2.4rem,7vw,4.8rem);font-weight:400;margin:0 0 28px;line-height:1.15;animation:fpTitleGlow 3s ease-in-out infinite alternate}
.fp-letter{display:inline-block}
.fp-letter span{display:inline-block;animation:fpWave 2.4s ease-in-out infinite}
@keyframes fpWave{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes fpTitleGlow{0%{text-shadow:0 0 14px rgba(255,110,199,.5)}100%{text-shadow:0 0 26px rgba(125,249,255,.65)}}
.fp-spark{display:inline-block;margin-left:14px;color:#ffd36e;text-shadow:0 0 16px #ffd36e}

.fp-msg p{color:#e9defa;font-size:1.2rem;line-height:1.8;max-width:640px;margin:0 auto 14px;min-height:3.4em}
.fp-caret{color:#ff6ec7;animation:fpBlink .8s steps(1) infinite}
@keyframes fpBlink{50%{opacity:0}}

.fp-cake{width:min(280px,70%);margin:0 auto;display:block;filter:drop-shadow(0 0 24px rgba(255,110,199,.35))}
.fp-hint{color:#e9defa;font-size:1.05rem;margin:10px 0 24px}

.fp-btn{background:linear-gradient(135deg,#ff6ec7,#7d5cff);color:#fff;border:none;border-radius:999px;padding:14px 34px;font-size:1rem;font-weight:600;letter-spacing:.04em;cursor:pointer;animation:fpBtnGlow 2s ease-in-out infinite}
.fp-btn.sm{padding:10px 24px;font-size:.9rem;margin:14px 0 26px}
@keyframes fpBtnGlow{0%,100%{box-shadow:0 0 0 0 rgba(255,110,199,.55),0 8px 26px rgba(125,92,255,.4)}50%{box-shadow:0 0 0 14px rgba(255,110,199,0),0 8px 34px rgba(125,92,255,.6)}}

.fp-bottom{font-size:13px;letter-spacing:.3em;color:#a999d1}
.fp-heart{display:inline-block;color:#ff6ec7;animation:fpHeart 1.1s ease-in-out infinite}
@keyframes fpHeart{0%,100%{transform:scale(1)}20%{transform:scale(1.5)}40%{transform:scale(1.1)}60%{transform:scale(1.5)}}

@media(max-width:600px){
  .fp-card{padding:40px 22px;background:rgba(255,255,255,.075);backdrop-filter:none;-webkit-backdrop-filter:none;animation:fpBob 8s ease-in-out infinite;box-shadow:0 18px 48px rgba(0,0,0,.38)}
  .fp-msg p{font-size:1.05rem}
  .fp-blob{opacity:.24;filter:none;animation:none}
  .fp-small{animation:none}
  .fp-title{animation:none;text-shadow:0 0 14px rgba(255,110,199,.35)}
  .fp-letter span{animation-duration:3.6s}
  .fp-btn{animation:none;box-shadow:0 8px 22px rgba(125,92,255,.34)}
  .fp-cake path{filter:none!important}
  .fp-confetti{touch-action:manipulation}
}
@media(prefers-reduced-motion:reduce){
  .fp-page *, .fp-page *::before, .fp-page *::after{animation:none!important;transition-duration:.01ms!important}
  .fp-card{backdrop-filter:none;-webkit-backdrop-filter:none}
}
`;

/* ---------- particle engine: confetti + fireworks ---------- */
const fx = {
  parts: [],
  running: false,
  canvas: null,
  context: null,
  frameId: 0,
  lastFrameTime: 0,
  mobile: false,
};

function fxLoop(timestamp) {
  const c = fx.canvas;
  const ctx = fx.context;
  if (!c || !ctx) {
    fx.running = false;
    fx.frameId = 0;
    return;
  }
  if (fx.mobile && timestamp - fx.lastFrameTime < 32) {
    fx.frameId = requestAnimationFrame(fxLoop);
    return;
  }
  fx.lastFrameTime = timestamp;
  ctx.clearRect(0, 0, c.width, c.height);
  fx.parts.forEach((p) => {
    p.vy += p.g;
    p.vx *= p.drag;
    p.vy *= p.drag > 0.98 ? 1 : p.drag;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= p.decay;
    ctx.save();
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === "rect") {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.shadowBlur = fx.mobile ? 0 : 10;
      if (!fx.mobile) ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
  let alive = 0;
  for (const particle of fx.parts) {
    if (particle.life > 0 && particle.y < c.height + 40) {
      fx.parts[alive] = particle;
      alive += 1;
    }
  }
  fx.parts.length = alive;
  if (fx.parts.length) fx.frameId = requestAnimationFrame(fxLoop);
  else {
    ctx.clearRect(0, 0, c.width, c.height);
    fx.running = false;
    fx.frameId = 0;
  }
}

function fxStart(canvas, mobile) {
  fx.canvas = canvas;
  fx.mobile = mobile;
  if (canvas.width !== window.innerWidth) canvas.width = window.innerWidth;
  if (canvas.height !== window.innerHeight) canvas.height = window.innerHeight;
  fx.context = canvas.getContext("2d");
  if (!fx.context) return false;
  if (!fx.running) {
    fx.running = true;
    fx.lastFrameTime = 0;
    fx.frameId = requestAnimationFrame(fxLoop);
  }
  return true;
}

const pick = () => FP_PALETTE[Math.floor(Math.random() * FP_PALETTE.length)];

function fireConfetti(canvas, mobile) {
  if (!fxStart(canvas, mobile)) return;
  [0.2, 0.5, 0.8].forEach((f) => {
    for (let i = 0; i < (mobile ? 30 : 80); i++) {
      if (mobile && fx.parts.length >= 220) return;
      fx.parts.push({
        x: canvas.width * f,
        y: canvas.height * 0.78,
        vx: (Math.random() - 0.5) * 16,
        vy: -(Math.random() * 18 + 8),
        g: 0.35,
        drag: 0.99,
        size: Math.random() * 7 + 4,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: pick(),
        shape: Math.random() > 0.6 ? "circle" : "rect",
        life: 1,
        decay: 0.006,
      });
    }
  });
}

function fireFirework(canvas, x, y, mobile) {
  if (!fxStart(canvas, mobile)) return;
  const color = pick();
  const alt = pick();
  const particleCount = mobile ? 26 : 70;
  for (let i = 0; i < particleCount; i++) {
    if (mobile && fx.parts.length >= 220) break;
    const a = (Math.PI * 2 * i) / particleCount;
    const s = Math.random() * 5 + 2;
    fx.parts.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      g: 0.06,
      drag: 0.97,
      size: Math.random() * 3 + 3,
      rot: 0,
      vr: 0,
      color: i % 3 === 0 ? alt : color,
      shape: "circle",
      life: 1,
      decay: 0.012,
    });
  }
}

function celebrate(canvas, mobile, reducedMotion, timers) {
  if (!canvas) return;
  if (reducedMotion) {
    if (fx.frameId) cancelAnimationFrame(fx.frameId);
    fx.parts = [];
    fx.running = false;
    fx.frameId = 0;
    fx.canvas = null;
    fx.context = null;
    if (canvas.width !== window.innerWidth) canvas.width = window.innerWidth;
    if (canvas.height !== window.innerHeight) canvas.height = window.innerHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 18; i++) {
      context.fillStyle = pick();
      context.globalAlpha = 0.8;
      context.fillRect(
        (canvas.width * (i + 1)) / 19,
        canvas.height * (0.18 + (i % 4) * 0.13),
        5,
        3
      );
    }
    context.globalAlpha = 1;
    const timer = setTimeout(() => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      timers.delete(timer);
    }, 700);
    timers.add(timer);
    return;
  }
  fireConfetti(canvas, mobile);
  [350, 800, 1300].forEach((t) => {
    const timer = setTimeout(() => {
      timers.delete(timer);
      fireFirework(
        canvas,
        window.innerWidth * (0.15 + Math.random() * 0.7),
        window.innerHeight * (0.15 + Math.random() * 0.35),
        mobile
      );
    }, t);
    timers.add(timer);
  });
}

/* ---------- typewriter ---------- */
function Typewriter({ text, start, onDone, speed = 28 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (n >= text.length) {
      onDone && onDone();
      return;
    }
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [n, start, text, speed, onDone]);
  return (
    <span>
      {text.slice(0, n)}
      {start && n < text.length && <span className="fp-caret">|</span>}
    </span>
  );
}

/* ---------- cake ---------- */
function Cake({ blown, mobile, reducedMotion }) {
  const candleColors = ["#7df9ff", "#ffd36e", "#ff9bd6"];
  return (
    <svg viewBox="0 0 240 220" className="fp-cake" aria-hidden>
      <ellipse cx="120" cy="204" rx="104" ry="10" fill="#000" opacity=".35" />
      <rect x="30" y="140" width="180" height="58" rx="12" fill="#4b2a7a" />
      <path d="M30 152 q15 18 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v-12 h-180z" fill="#ff6ec7" />
      <circle cx="60" cy="178" r="4" fill="#ffd36e" />
      <circle cx="120" cy="182" r="4" fill="#7df9ff" />
      <circle cx="180" cy="178" r="4" fill="#ffd36e" />
      <rect x="62" y="92" width="116" height="52" rx="10" fill="#6b3fa8" />
      <path d="M62 104 q14 16 29 0 t29 0 t29 0 t29 0 v-12 h-116z" fill="#fff0f8" />
      {[88, 120, 152].map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y="62" width="8" height="32" rx="2" fill={candleColors[i]} />
          <rect x={x - 4} y="70" width="8" height="4" fill="#fff" opacity=".6" />
          {!blown ? (
            <motion.path
              d={`M${x} 40 q-8 10 0 20 q8 -10 0 -20z`}
              fill="#ffd36e"
              style={{ transformOrigin: `${x}px 58px`, filter: "drop-shadow(0 0 8px #ffb347)" }}
              animate={
                reducedMotion
                  ? { scaleY: 1, rotate: 0 }
                  : mobile
                    ? { scaleY: [1, 1.12, 1], rotate: [-2, 2, -2] }
                    : { scaleY: [1, 1.2, 0.95, 1.12, 1], rotate: [-3, 3, -2, 2, -3] }
              }
              transition={{
                duration: mobile ? 1.35 + i * 0.12 : 0.9 + i * 0.15,
                repeat: reducedMotion ? 0 : Infinity,
              }}
            />
          ) : (
            <motion.circle
              cx={x}
              cy="56"
              r="3"
              fill="#cbb8ff"
              initial={{ opacity: 0.85, cy: 56 }}
              animate={{ opacity: 0, cy: 18, r: 8 }}
              transition={{ duration: 1.6 }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/* ---------- background decorations (generated once) ---------- */
const BALLOON_COLORS = ["#ff6ec7", "#7d5cff", "#2fd8ff", "#ffd36e", "#ff9bd6"];

function FinalPage() {
  const [phase, setPhase] = useState("cake"); // cake -> blown -> message
  const [lineIndex, setLineIndex] = useState(0);
  const [allDone, setAllDone] = useState(false);
  const canvasRef = useRef(null);
  const blowTimerRef = useRef(null);
  const celebrationTimersRef = useRef(new Set());
  const mobile = useIsMobile();
  const reducedMotion = useReducedMotion();

  const stars = useMemo(
    () => {
      const random = createSeededRandom(17);
      return Array.from({ length: mobile ? 24 : 45 }, () => ({
        left: random() * 100,
        top: random() * 100,
        delay: random() * 3,
        dur: 2 + random() * 3,
      }));
    },
    [mobile]
  );

  const sparkles = useMemo(
    () => {
      const random = createSeededRandom(31);
      return Array.from({ length: mobile ? 8 : 20 }, () => ({
        left: random() * 100,
        top: random() * 100,
        size: random() * 12 + 8,
        delay: random() * 4,
        dur: random() * 3 + 3,
        color: FP_PALETTE[Math.floor(random() * 4)],
      }));
    },
    [mobile]
  );

  const balloons = useMemo(
    () => {
      const random = createSeededRandom(47);
      return Array.from({ length: mobile ? 5 : 9 }, (_, i) => ({
        left: 4 + i * 11 + random() * 4,
        size: 38 + random() * 26,
        delay: random() * 6,
        dur: 11 + random() * 8,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      }));
    },
    [mobile]
  );

  const blow = (e) => {
    e.stopPropagation();
    if (phase !== "cake") return;
    setPhase("blown");
    blowTimerRef.current = setTimeout(() => {
      celebrate(canvasRef.current, mobile, reducedMotion, celebrationTimersRef.current);
      setPhase("message");
    }, reducedMotion ? 250 : mobile ? 900 : 1200);
  };

  const replay = (e) => {
    e.stopPropagation();
    celebrate(canvasRef.current, mobile, reducedMotion, celebrationTimersRef.current);
  };

  // click anywhere = little firework
  const burst = (e) => {
    if (canvasRef.current && !reducedMotion) {
      fireFirework(canvasRef.current, e.clientX, e.clientY, mobile);
    }
  };

  useEffect(
    () => () => {
      clearTimeout(blowTimerRef.current);
      celebrationTimersRef.current.forEach(clearTimeout);
      if (fx.frameId) cancelAnimationFrame(fx.frameId);
      fx.parts = [];
      fx.running = false;
      fx.frameId = 0;
      fx.canvas = null;
      fx.context = null;
    },
    []
  );

  const handleLineDone = useCallback(() => {
    setLineIndex((i) => {
      if (i + 1 >= FP_LINES.length) {
        setAllDone(true);
        return i;
      }
      return i + 1;
    });
  }, []);

  return (
    <div className="fp-page" onClick={burst}>
      <style>{FP_CSS}</style>

      <div className="fp-blob b1" />
      <div className="fp-blob b2" />
      <div className="fp-blob b3" />

      {stars.map((s, i) => (
        <span
          key={i}
          className="fp-star-dot"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}

      {sparkles.map((s, i) => (
        <motion.span
          key={i}
          className="fp-sparkle"
          style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size, color: s.color }}
          animate={
            reducedMotion
              ? { opacity: 0.45 }
              : mobile
                ? { opacity: [0.2, 0.75, 0.2] }
                : { y: [0, -34, 0], opacity: [0.15, 0.9, 0.15], rotate: [0, 180, 360] }
          }
          transition={{
            duration: mobile ? s.dur * 1.4 : s.dur,
            delay: s.delay,
            repeat: reducedMotion ? 0 : Infinity,
          }}
        >
          ✦
        </motion.span>
      ))}

      {phase === "message" &&
        balloons.map((b, i) => (
          <div
            key={i}
            className="fp-balloon"
            style={{
              left: `${b.left}%`,
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.delay}s`,
            }}
          >
            <i style={{ width: b.size, height: b.size * 1.2, background: b.color }} />
            <b />
          </div>
        ))}

      <canvas ref={canvasRef} className="fp-confetti" />

      <AnimatePresence mode="wait">
        {phase !== "message" ? (
          <motion.div
            key="cake"
            className="fp-wrap"
            initial={reducedMotion ? false : mobile ? { opacity: 0, y: -16, scale: 0.98 } : { opacity: 0, y: -80, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={mobile ? { opacity: 0, scale: 1.03 } : { opacity: 0, scale: 1.1, filter: "blur(8px)" }}
            transition={mobile ? { duration: 0.35 } : { type: "spring", stiffness: 120, damping: 12 }}
          >
            <div className="fp-card">
              <span className="fp-small">ONE LAST THING</span>
              <motion.div
                animate={
                  reducedMotion
                    ? { y: 0, rotate: 0 }
                    : mobile
                      ? { y: [0, -3, 0] }
                      : { y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }
                }
                transition={{ duration: mobile ? 5 : 3.5, repeat: reducedMotion ? 0 : Infinity, ease: "easeInOut" }}
              >
                <Cake blown={phase === "blown"} mobile={mobile} reducedMotion={reducedMotion} />
              </motion.div>
              <p className="fp-hint">
                {phase === "cake" ? "Make a wish… then blow the candles" : "✨ Wish made ✨"}
              </p>
              {phase === "cake" && (
                <motion.button
                  className="fp-btn"
                  whileHover={mobile ? undefined : { scale: 1.08 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.93 }}
                  onClick={blow}
                >
                  Blow the candles 🎂
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="msg"
            className="fp-wrap"
            initial={reducedMotion ? false : mobile ? { opacity: 0, y: 12 } : { opacity: 0, y: 60, scale: 0.9, rotateX: 25 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={mobile ? { duration: 0.4 } : { type: "spring", stiffness: 90, damping: 14 }}
          >
            <div className="fp-card">
              <motion.span
                className="fp-small"
                initial={{ opacity: 0, letterSpacing: "1em" }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2 }}
              >
                A LITTLE MESSAGE FOR YOU
              </motion.span>

              <h1 className="fp-title">
                {TITLE.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    className="fp-letter"
                    initial={reducedMotion ? false : mobile ? { opacity: 0, y: 12 } : { opacity: 0, y: 50, scale: 0.3, rotate: -15 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    transition={{
                      type: mobile ? "tween" : "spring",
                      stiffness: 220,
                      damping: 12,
                      duration: mobile ? 0.35 : undefined,
                      delay: 0.3 + i * 0.07,
                    }}
                  >
                    <span
                      style={{
                        color: TITLE_COLORS[i % TITLE_COLORS.length],
                        animationDelay: `${i * 0.12}s`,
                      }}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  </motion.span>
                ))}
                <motion.span
                  className="fp-spark"
                  animate={reducedMotion ? { rotate: 0, scale: 1 } : mobile ? { scale: [1, 1.15, 1] } : { rotate: 360, scale: [1, 1.35, 1] }}
                  transition={{ duration: mobile ? 4.5 : 4, repeat: reducedMotion ? 0 : Infinity, ease: "linear" }}
                >
                  ✦
                </motion.span>
              </h1>

              <div className="fp-msg">
                {FP_LINES.map((line, i) => (
                  <p key={i}>
                    {i <= lineIndex && (
                      <Typewriter
                        text={line}
                        start={i === lineIndex}
                        onDone={i === lineIndex ? handleLineDone : undefined}
                      />
                    )}
                  </p>
                ))}
              </div>

              <AnimatePresence>
                {allDone && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <motion.button
                      className="fp-btn sm"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={replay}
                    >
                      🎉 Celebrate again
                    </motion.button>
                    <div className="fp-bottom">
                      MADE WITH LOVE · <span className="fp-heart">♥</span> · ALWAYS
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* =====================================================
   APP (routes unchanged)
   ===================================================== */

function App() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("welcome");

  // Loader complete
  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Welcome → Apology
  const handleWelcomeContinue = () => {
    setCurrentPage("apology");
  };

  // Apology → Letter
  const handleApologyContinue = () => {
    setCurrentPage("letter");
  };

  // Letter → Reasons
  const handleLetterContinue = () => {
    setCurrentPage("reasons");
  };

  // Reasons → Gift
  const handleReasonsContinue = () => {
    setCurrentPage("birthday");
  };

  // Gift → Final Message
  const handleGiftContinue = () => {
    setCurrentPage("final");
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Loader onComplete={handleLoaderComplete} />
          </motion.div>
        ) : (
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
          >
            {currentPage === "welcome" && (
              <Welcome onContinue={handleWelcomeContinue} />
            )}

            {currentPage === "apology" && (
              <Apology onContinue={handleApologyContinue} />
            )}

            {currentPage === "letter" && (
              <Letter onContinue={handleLetterContinue} />
            )}

            {currentPage === "reasons" && (
              <Reasons onContinue={handleReasonsContinue} />
            )}

            {currentPage === "birthday" && (
              <Gift onContinue={handleGiftContinue} />
            )}

            {currentPage === "final" && <FinalPage />}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;