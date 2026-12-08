import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ------------------------------------------------------------------
   EDIT THESE: swap in your own words, inside jokes and memories.
   Each reason lights up one star of a heart-shaped constellation.
------------------------------------------------------------------- */
const reasons = [
  {
    title: "Your smile",
    message:
      "It fixes bad days without even trying. I catch myself doing things just to see it.",
  },
  {
    title: "Your heart",
    message:
      "You care quietly and completely. People are better off for knowing you, and I am too.",
  },
  {
    title: "The little things",
    message:
      "The texts, the small favours, the way you remember details. You never think they matter. They do.",
  },
  {
    title: "How you make me feel",
    message:
      "Calm, safe, and a little silly. I can be exactly myself with you.",
  },
  {
    title: "Our ordinary days",
    message:
      "Nothing fancy needed. A walk, some food, your company. That's my favourite kind of day.",
  },
  {
    title: "You, just as you are",
    message:
      "Not a perfect version of you. The real one, who I'd choose again every single time.",
  },
];

/* Heart outline, drawn star to star (viewBox 0 0 200 190) */
const stars = [
  { x: 100, y: 168 }, // bottom tip
  { x: 34, y: 100 }, // left
  { x: 58, y: 44 }, // left lobe
  { x: 100, y: 74 }, // centre dip
  { x: 142, y: 44 }, // right lobe
  { x: 166, y: 100 }, // right
];

function Reasons({ onContinue, name = "my favourite person" }) {
  const [current, setCurrent] = useState(0);
  const last = reasons.length - 1;
  const finished = current === last;

  // background twinkle stars (generated once)
  const sky = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 6,
        dur: 3 + Math.random() * 4,
      })),
    []
  );

  const handleNext = () => {
    if (!finished) setCurrent((c) => c + 1);
    else onContinue?.();
  };

  const handleBack = () => setCurrent((c) => Math.max(0, c - 1));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,300;1,9..144,400&family=Caveat:wght@500;600&display=swap');

        .rs {
          --night: #0b0a22;
          --dusk: #241446;
          --rose: #ff8fab;
          --gold: #f6d9a0;
          --ink: #f7efe6;
          --mist: #b9aecb;
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 20px;
          overflow: hidden;
          color: var(--ink);
          font-family: "Fraunces", Georgia, serif;
          background:
            radial-gradient(ellipse 70% 50% at 50% 105%, rgba(255,143,171,.28), transparent 70%),
            radial-gradient(ellipse 80% 60% at 50% 0%, var(--dusk), transparent 70%),
            var(--night);
        }

        .rs-sky { position: absolute; inset: 0; pointer-events: none; }
        .rs-dot {
          position: absolute;
          border-radius: 50%;
          background: #fff;
          animation: rs-twinkle ease-in-out infinite;
        }
        @keyframes rs-twinkle {
          0%, 100% { opacity: .15; transform: scale(.8); }
          50%      { opacity: .9;  transform: scale(1.2); }
        }

        .rs-inner {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 520px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .rs-hand {
          font-family: "Caveat", cursive;
          font-weight: 500;
          color: var(--rose);
          font-size: 24px;
          line-height: 1.2;
        }

        .rs-heading {
          font-weight: 300;
          font-style: italic;
          font-size: clamp(32px, 7vw, 48px);
          line-height: 1.15;
          margin: 6px 0 4px;
          letter-spacing: -.01em;
        }

        .rs-heart {
          width: min(300px, 70vw);
          margin: 10px 0 6px;
          overflow: visible;
        }
        .rs-star-hit { cursor: pointer; outline: none; }
        .rs-star-hit:focus-visible circle.rs-ring {
          stroke: var(--gold);
          stroke-width: 1.5;
        }

        .rs-count {
          font-family: "Caveat", cursive;
          font-size: 22px;
          color: var(--gold);
          margin-top: 4px;
        }

        .rs-title {
          font-weight: 500;
          font-size: clamp(30px, 6vw, 40px);
          margin: 2px 0 12px;
          color: var(--ink);
        }

        .rs-message {
          font-weight: 300;
          font-size: 17px;
          line-height: 1.8;
          color: var(--mist);
          max-width: 400px;
          margin: 0 auto;
          min-height: 124px;
        }

        .rs-actions {
          display: flex;
          gap: 12px;
          align-items: center;
          justify-content: center;
          margin-top: 10px;
        }

        .rs-btn {
          font-family: "Fraunces", Georgia, serif;
          font-size: 16px;
          padding: 14px 30px;
          border-radius: 999px;
          cursor: pointer;
          border: 1px solid transparent;
          transition: transform .2s ease, box-shadow .3s ease, background .3s ease;
        }
        .rs-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }

        .rs-next {
          color: #2a1130;
          font-weight: 500;
          background: linear-gradient(135deg, var(--gold), var(--rose));
          box-shadow: 0 8px 28px rgba(255,143,171,.3);
        }
        .rs-next:hover { transform: translateY(-2px); box-shadow: 0 12px 34px rgba(255,143,171,.45); }

        .rs-back {
          background: transparent;
          color: var(--mist);
          border-color: rgba(185,174,203,.35);
          padding: 14px 22px;
        }
        .rs-back:hover { color: var(--ink); border-color: var(--mist); }
        .rs-back[disabled] { opacity: 0; pointer-events: none; }

        @media (max-width: 480px) {
          .rs-message { font-size: 16px; min-height: 140px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .rs-dot { animation: none; opacity: .5; }
        }
      `}</style>

      <section className="rs">
        {/* twinkling sky */}
        <div className="rs-sky" aria-hidden="true">
          {sky.map((s) => (
            <span
              key={s.id}
              className="rs-dot"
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

        <div className="rs-inner">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="rs-hand">for {name}</div>
            <h1 className="rs-heading">
              I looked up, and every star spelled out a reason.
            </h1>
          </motion.div>

          {/* heart constellation */}
          <svg
            className="rs-heart"
            viewBox="0 0 200 190"
            role="group"
            aria-label="Heart constellation. Each star is one reason."
          >
            <defs>
              <filter id="rs-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="rs-line" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f6d9a0" />
                <stop offset="1" stopColor="#ff8fab" />
              </linearGradient>
            </defs>

            {/* soft heart fill when complete */}
            <motion.path
              d={`M ${stars.map((s) => `${s.x} ${s.y}`).join(" L ")} Z`}
              fill="rgba(255,143,171,.16)"
              initial={false}
              animate={{ opacity: finished ? 1 : 0 }}
              transition={{ duration: 1.2 }}
            />

            {/* lines between lit stars */}
            {stars.slice(1).map((s, i) => (
              <motion.line
                key={`l${i}`}
                x1={stars[i].x}
                y1={stars[i].y}
                x2={s.x}
                y2={s.y}
                stroke="url(#rs-line)"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={false}
                animate={{
                  pathLength: current >= i + 1 ? 1 : 0,
                  opacity: current >= i + 1 ? 0.9 : 0,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            ))}

            {/* closing line back to the tip */}
            <motion.line
              x1={stars[last].x}
              y1={stars[last].y}
              x2={stars[0].x}
              y2={stars[0].y}
              stroke="url(#rs-line)"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: finished ? 1 : 0, opacity: finished ? 0.9 : 0 }}
              transition={{ duration: 0.9, delay: finished ? 0.7 : 0 }}
            />

            {/* the stars */}
            {stars.map((s, i) => {
              const lit = i <= current;
              const active = i === current;
              return (
                <g
                  key={i}
                  className="rs-star-hit"
                  role="button"
                  tabIndex={0}
                  aria-label={`Reason ${i + 1}: ${reasons[i].title}`}
                  onClick={() => setCurrent(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setCurrent(i);
                    }
                  }}
                >
                  <circle className="rs-ring" cx={s.x} cy={s.y} r="13" fill="transparent" stroke="transparent" />
                  {active && (
                    <motion.circle
                      cx={s.x}
                      cy={s.y}
                      r="6"
                      fill="none"
                      stroke="#f6d9a0"
                      strokeWidth="1"
                      animate={{ r: [6, 14], opacity: [0.8, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <motion.circle
                    cx={s.x}
                    cy={s.y}
                    initial={false}
                    animate={{
                      r: lit ? (active ? 5 : 3.6) : 2,
                      fill: lit ? "#f6d9a0" : "#6c6390",
                    }}
                    transition={{ duration: 0.5 }}
                    filter={lit ? "url(#rs-glow)" : undefined}
                  />
                </g>
              );
            })}
          </svg>

          <div className="rs-count">
            reason {current + 1} of {reasons.length}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.45 }}
              aria-live="polite"
            >
              <h2 className="rs-title">{reasons[current].title}</h2>
              <p className="rs-message">{reasons[current].message}</p>
            </motion.div>
          </AnimatePresence>

          <div className="rs-actions">
            <button
              className="rs-btn rs-back"
              onClick={handleBack}
              disabled={current === 0}
            >
              Back
            </button>
            <button className="rs-btn rs-next" onClick={handleNext}>
              {finished ? "Open your birthday wish" : "Light the next star"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Reasons;