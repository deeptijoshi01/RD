import { useEffect, useMemo, useState } from "react";
import useIsMobile from "../hooks/useIsMobile";
import createSeededRandom from "../utils/createSeededRandom";

/**
 * Constellation birthday loader (mobile first)
 * Props:
 *  - onComplete : called after the exit fade
 *  - name       : his name, written inside the heart at the end
 *  - duration   : total time in ms (default 7500)
 *  - messages   : 3 lines that appear one by one (optional)
 */

const DEFAULT_MESSAGES = [
  "A thousand feelings, one little surprise",
  "Making this moment unforgettable",
  "Happy birthday",
];

function Loader({
  onComplete,
  name = "ROSHAN",
  duration = 7500,
  messages = DEFAULT_MESSAGES,
}) {
  const [msg, setMsg] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const mobile = useIsMobile();

  useEffect(() => {
    const drawEnd = duration - 2600;
    const marks = [0, drawEnd * 0.55, drawEnd + 300];
    const timers = marks.map((t, i) => setTimeout(() => setMsg(i), t));
    const leave = setTimeout(() => setLeaving(true), duration - 800);
    const done = setTimeout(() => onComplete?.(), duration);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, [duration, onComplete]);

  // Heart constellation points (parametric heart, 14 stars)
  const N = 14;
  const pts = useMemo(() => {
    const out = [];
    for (let i = 0; i < N; i++) {
      const t = Math.PI + (i / N) * Math.PI * 2; // start at the bottom tip
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
      out.push({ x: 150 + x * 7.4, y: 132 - y * 7.4 });
    }
    return out;
  }, []);

  const drawStart = 900;
  const drawEnd = duration - 2600;
  const seg = (drawEnd - drawStart) / N;

  const sky = useMemo(
    () => {
      const random = createSeededRandom(37);
      return Array.from({ length: mobile ? 30 : 70 }, (_, i) => ({
        id: i,
        top: random() * 100,
        left: random() * 100,
        size: 0.8 + random() * 1.8,
        delay: random() * 6,
        dur: 2.5 + random() * 4,
      }));
    },
    [mobile]
  );

  const heartPath =
    pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400;1,500&family=Jost:wght@300;400&display=swap');

        .cs {
          --night: #070816;
          --indigo: #1a1646;
          --plum: #4a1d4f;
          --gold: #e2c27d;
          --gold-soft: #f7e8c2;
          --pearl: #efeaf7;
          position: fixed;
          inset: 0;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: max(24px, env(safe-area-inset-top)) 20px max(24px, env(safe-area-inset-bottom));
          background:
            radial-gradient(80% 50% at 80% 8%, rgba(120,90,200,0.28) 0%, rgba(0,0,0,0) 70%),
            radial-gradient(90% 55% at 12% 88%, rgba(150,60,120,0.30) 0%, rgba(0,0,0,0) 70%),
            radial-gradient(120% 80% at 50% 40%, var(--indigo) 0%, var(--night) 75%);
          color: var(--pearl);
          font-family: "Jost", "Segoe UI", sans-serif;
          text-align: center;
          z-index: 9999;
          opacity: 1;
          transition: opacity .8s ease, filter .8s ease;
        }
        .cs.leaving { opacity: 0; filter: blur(6px); }

        .cs::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .08;
          mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
        }

        /* ---------- sky ---------- */
        .cs-dot {
          position: absolute;
          border-radius: 50%;
          background: var(--gold-soft);
          opacity: 0;
          animation: csTwinkle var(--dur) ease-in-out var(--delay) infinite;
        }
        .cs-moon {
          position: absolute;
          top: max(34px, calc(env(safe-area-inset-top) + 18px));
          right: 26px;
          width: 54px;
          height: 54px;
          opacity: 0;
          animation: csFade 2s ease .4s forwards;
          filter: drop-shadow(0 0 16px rgba(247,232,194,0.55));
        }
        .cs-shoot {
          position: absolute;
          top: 12%;
          left: 70%;
          width: 110px;
          height: 1px;
          background: linear-gradient(90deg, rgba(247,232,194,0) 0%, rgba(247,232,194,.95) 100%);
          transform: rotate(-32deg);
          opacity: 0;
          animation: csShoot 5.5s ease-in var(--d) infinite;
        }

        /* ---------- constellation ---------- */
        .cs-art {
          position: relative;
          width: min(88vw, 360px);
          aspect-ratio: 300 / 270;
          animation: csFade 1.6s ease both;
        }
        .cs-svg { width: 100%; height: 100%; overflow: visible; }

        .cs-fill {
          fill: url(#csHeartGlow);
          opacity: 0;
          animation: csFade 2s ease ${drawEnd}ms forwards, csBreathe 3.4s ease-in-out ${drawEnd + 2000}ms infinite;
        }
        .cs-line {
          stroke: url(#csLineGrad);
          stroke-width: 1.1;
          stroke-linecap: round;
          fill: none;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: csDraw ${Math.round(seg * 1.25)}ms cubic-bezier(.4,.1,.3,1) var(--d) forwards;
          filter: drop-shadow(0 0 3px rgba(226,194,125,.7));
        }
        .cs-star {
          transform-box: fill-box;
          transform-origin: center;
          opacity: 0;
          animation: csPop 900ms cubic-bezier(.2,1.4,.4,1) var(--d) forwards;
        }
        .cs-star-core { fill: var(--gold-soft); filter: drop-shadow(0 0 5px rgba(247,232,194,.95)); }
        .cs-star-ray { stroke: var(--gold-soft); stroke-width: .8; stroke-linecap: round; opacity: .8; }

        .cs-name {
          position: absolute;
          left: 0;
          right: 0;
          top: 40%;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-style: italic;
          font-weight: 400;
          font-size: clamp(26px, 8.4vw, 40px);
          line-height: 1;
          color: var(--gold-soft);
          text-shadow: 0 0 22px rgba(226,194,125,.55);
          opacity: 0;
          transform: translateY(8px) scale(.96);
          filter: blur(6px);
          animation: csName 1.8s cubic-bezier(.2,.7,.2,1) ${drawEnd + 200}ms forwards;
        }

        /* ---------- date ---------- */
        .cs-date {
          margin-top: clamp(14px, 3.6vh, 30px);
          font-family: "Cormorant Garamond", Georgia, serif;
          font-style: italic;
          font-weight: 300;
          font-size: clamp(54px, 17vw, 88px);
          line-height: 1;
          letter-spacing: 6px;
          padding-left: 6px;
          background: linear-gradient(100deg, #b99555 0%, #f7e8c2 28%, #e2c27d 50%, #f7e8c2 72%, #b99555 100%);
          background-size: 220% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          opacity: 0;
          animation: csFade 1.8s ease 1s forwards, csShimmer 5s linear 2.4s infinite;
        }

        /* ---------- words ---------- */
        .cs-words {
          position: relative;
          width: 100%;
          max-width: 320px;
          height: 2.6em;
          margin-top: clamp(14px, 3vh, 24px);
          font-size: 14.5px;
          font-weight: 300;
          letter-spacing: .6px;
          color: rgba(239,234,247,.78);
        }
        .cs-line-msg {
          position: absolute;
          inset: 0;
          display: flex;
          justify-content: center;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity .8s ease, transform .8s ease;
        }
        .cs-line-msg.on { opacity: 1; transform: none; }
        .cs-line-msg.last {
          font-family: "Cormorant Garamond", Georgia, serif;
          font-style: italic;
          font-size: 22px;
          letter-spacing: .5px;
          color: var(--gold-soft);
        }

        /* ---------- keyframes ---------- */
        @keyframes csFade { to { opacity: 1; } }
        @keyframes csDraw { to { stroke-dashoffset: 0; } }
        @keyframes csPop {
          0% { opacity: 0; transform: scale(.2) rotate(-40deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes csTwinkle {
          0%, 100% { opacity: 0; transform: scale(.6); }
          50% { opacity: .9; transform: scale(1); }
        }
        @keyframes csBreathe {
          0%, 100% { opacity: .75; }
          50% { opacity: 1; }
        }
        @keyframes csName { to { opacity: 1; transform: none; filter: blur(0); } }
        @keyframes csShimmer {
          from { background-position: 220% 0; }
          to { background-position: -220% 0; }
        }
        @keyframes csShoot {
          0% { opacity: 0; transform: translate(0,0) rotate(-32deg); }
          4% { opacity: 1; }
          16% { opacity: 0; transform: translate(-260px, 165px) rotate(-32deg); }
          100% { opacity: 0; transform: translate(-260px, 165px) rotate(-32deg); }
        }

        @media (min-width: 768px) {
          .cs-words { font-size: 16px; }
        }
        @media (max-width: 600px) {
          .cs::after { display: none; }
          .cs-line { filter: drop-shadow(0 0 1px rgba(226,194,125,.45)); }
          .cs-star-core { filter: drop-shadow(0 0 2px rgba(247,232,194,.7)); }
        }
        @media (prefers-reduced-motion: reduce) {
          .cs, .cs * { animation-duration: .01ms !important; animation-delay: 0s !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <div
        className={`cs ${leaving ? "leaving" : ""}`}
        role="status"
        aria-live="polite"
        aria-label="A birthday surprise is loading"
      >
        {sky.map((s) => (
          <span
            key={s.id}
            className="cs-dot"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              "--delay": `${s.delay}s`,
              "--dur": `${s.dur}s`,
            }}
          />
        ))}

        <span className="cs-shoot" style={{ "--d": "1.5s" }} />
        <span className="cs-shoot" style={{ "--d": "4.2s", top: "30%", left: "92%" }} />

        {/* crescent moon */}
        <svg className="cs-moon" viewBox="0 0 60 60" aria-hidden="true">
          <defs>
            <mask id="csMoonMask">
              <rect width="60" height="60" fill="white" />
              <circle cx="38" cy="24" r="22" fill="black" />
            </mask>
          </defs>
          <circle cx="28" cy="32" r="22" fill="#f7e8c2" mask="url(#csMoonMask)" />
        </svg>

        <div className="cs-art">
          <svg className="cs-svg" viewBox="0 0 300 270" aria-hidden="true">
            <defs>
              <radialGradient id="csHeartGlow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#e2c27d" stopOpacity="0.20" />
                <stop offset="70%" stopColor="#c46fa0" stopOpacity="0.07" />
                <stop offset="100%" stopColor="#c46fa0" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="csLineGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#b99555" />
                <stop offset="50%" stopColor="#f7e8c2" />
                <stop offset="100%" stopColor="#e2c27d" />
              </linearGradient>
            </defs>

            <path className="cs-fill" d={heartPath} />

            {pts.map((p, i) => {
              const q = pts[(i + 1) % N];
              return (
                <line
                  key={`l${i}`}
                  className="cs-line"
                  pathLength="1"
                  x1={p.x}
                  y1={p.y}
                  x2={q.x}
                  y2={q.y}
                  style={{ "--d": `${drawStart + i * seg}ms` }}
                />
              );
            })}

            {pts.map((p, i) => (
              <g
                key={`s${i}`}
                className="cs-star"
                style={{ "--d": `${Math.max(0, drawStart + i * seg - 120)}ms` }}
              >
                <circle className="cs-star-core" cx={p.x} cy={p.y} r={i % 3 === 0 ? 3 : 2.2} />
                <line className="cs-star-ray" x1={p.x - 7} y1={p.y} x2={p.x + 7} y2={p.y} />
                <line className="cs-star-ray" x1={p.x} y1={p.y - 7} x2={p.x} y2={p.y + 7} />
              </g>
            ))}
          </svg>

          <div className="cs-name">{name}</div>
        </div>

        <div className="cs-date" aria-label="12 12">12.12</div>

        <div className="cs-words">
          {messages.map((m, i) => (
            <div
              key={m}
              className={`cs-line-msg ${msg === i ? "on" : ""} ${i === messages.length - 1 ? "last" : ""}`}
            >
              {m}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Loader;