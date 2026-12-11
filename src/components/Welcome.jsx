
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";

/**
 * Welcome screen — Dusk Dream aesthetic
 */

const EASE = [0.22, 0.61, 0.36, 1];

/* ---------- Animation variants ---------- */

const stagger = (child, delay = 0) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: child,
      delayChildren: delay,
    },
  },
});

const maskRise = {
  hidden: { y: "115%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: EASE },
  },
};

const letterSoft = {
  hidden: { opacity: 0, y: 6 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const wordSoft = {
  hidden: {
    opacity: 0,
    y: "35%",
    filter: "blur(6px)",
  },
  show: {
    opacity: 1,
    y: "0%",
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

const rise = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE },
  },
};

const ruleDraw = {
  hidden: { width: 0, opacity: 0 },
  show: {
    width: 56,
    opacity: 1,
    transition: { duration: 1, ease: EASE },
  },
};

/* Parse italic words in heading */

function parseHeading(text) {
  const out = [];

  text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .forEach((tok) => {
      const italic = tok.startsWith("*") && tok.endsWith("*");
      const inner = italic ? tok.slice(1, -1) : tok;

      inner.split(/(\s+)/).forEach((w) => {
        if (!w || /^\s+$/.test(w)) return;
        out.push({ text: w, italic });
      });
    });

  return out;
}

/* Generate stable stars */

function makeStars(n) {
  let s = 7;

  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  return Array.from({ length: n }, () => ({
    left: rnd() * 100,
    top: rnd() * 100,
    size: 1 + rnd() * 1.8,
    dur: 3 + rnd() * 5,
    delay: rnd() * 6,
  }));
}

function Welcome({
  onContinue,
  eyebrow = "A little note for today",
  heading = "For you, *today.*",

  paragraphs = [
    "It's not just an ordinary day.",

    "If this day had never existed, you wouldn't be here, and our paths might never have crossed.",

    "This is the day someone incredibly special came into this world. And that makes it one of the most beautiful and meaningful days for me.",

    "Maybe for the world, it's just another date. But for me, it's the day that gave the world you.",

    "And honestly, I'll always be grateful that this day exists.",

    "And wait… before you rush to the next thing, I have a little request. I made all of this especially for you, and a little bit of my heart into every part of it. So please, no skipping, no rushing! Read everything, click everything, and explore every little surprise… so don't you dare just look at the first page and leave! 😂❤️",
  ],

  button = "Open, gently",
  footnote = "made with quiet care",
}) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const stars = useMemo(() => makeStars(mobile ? 24 : 46), [mobile]);

  const eyebrowChars = [...eyebrow];
  const headingWords = parseHeading(heading);

  const init = reduce ? false : "hidden";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

        .wl {
          --night-1: #14122B;
          --night-2: #241A45;
          --dusk: #4A2C5E;
          --rose: #A8607E;
          --glow: #F2B8A2;
          --text: #F3E9EE;
          --text-soft: rgba(243, 233, 238, 0.74);
          --text-faint: rgba(243, 233, 238, 0.45);
          --line: rgba(243, 233, 238, 0.2);

          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          overflow-x: hidden;
          display: flex;
          justify-content: center;

          background:
            radial-gradient(90% 60% at 80% 0%, rgba(168, 96, 126, 0.55) 0%, transparent 60%),
            radial-gradient(80% 60% at 0% 40%, rgba(74, 44, 94, 0.9) 0%, transparent 65%),
            radial-gradient(100% 70% at 50% 110%, rgba(242, 184, 162, 0.28) 0%, transparent 60%),
            linear-gradient(180deg, var(--night-1) 0%, var(--night-2) 55%, #3A2354 100%);

          background-attachment: fixed;
          color: var(--text);
          font-family: "Jost", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        /* Dreamy background */

        .wl-sky {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .wl-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          will-change: transform;
        }

        .wl-orb.a {
          width: 60vmax;
          height: 60vmax;
          left: -20vmax;
          top: -15vmax;
          background: radial-gradient(circle, rgba(168, 96, 126, 0.5), transparent 65%);
          animation: wlDriftA 26s ease-in-out infinite alternate;
        }

        .wl-orb.b {
          width: 50vmax;
          height: 50vmax;
          right: -18vmax;
          top: 30vh;
          background: radial-gradient(circle, rgba(110, 90, 190, 0.42), transparent 65%);
          animation: wlDriftB 32s ease-in-out infinite alternate;
        }

        .wl-orb.c {
          width: 45vmax;
          height: 45vmax;
          left: 5vmax;
          bottom: -22vmax;
          background: radial-gradient(circle, rgba(242, 184, 162, 0.32), transparent 65%);
          animation: wlDriftC 29s ease-in-out infinite alternate;
        }

        .wl-star {
          position: absolute;
          border-radius: 50%;
          background: #FFF4EC;
          box-shadow: 0 0 6px 1px rgba(255, 228, 215, 0.55);
          opacity: 0.2;
          animation: wlTwinkle ease-in-out infinite;
        }

        .wl::after {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          background: radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(10, 8, 24, 0.45) 100%);
        }

        .wl-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 460px;
          display: flex;
          flex-direction: column;
          padding:
            calc(max(40px, env(safe-area-inset-top)) + 40px) 26px
            calc(max(40px, env(safe-area-inset-bottom)) + 48px);
        }

        /* Eyebrow */

        .wl-eyebrow {
          font-size: 12px;
          letter-spacing: 0.3em;
          color: var(--glow);
          margin-bottom: 22px;
          font-weight: 400;
          text-transform: lowercase;
        }

        .wl-el {
          display: inline-block;
          will-change: transform, opacity;
        }

        /* Heading */

        .wl-title {
          margin: 0;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-weight: 300;
          font-size: clamp(52px, 15vw, 76px);
          line-height: 1;
          letter-spacing: -0.015em;
          color: var(--text);
          text-shadow: 0 0 40px rgba(242, 184, 162, 0.25);
        }

        .wl-wmask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding: 0 0.04em 0.18em;
          margin-bottom: -0.18em;
        }

        .wl-w {
          display: inline-block;
          will-change: transform;
        }

        .wl-w.em {
          font-style: italic;
          font-weight: 300;
          color: var(--glow);
          text-shadow: 0 0 28px rgba(242, 184, 162, 0.55);
        }

        /* Body */

        .wl-body {
          margin-top: 44px;
          display: flex;
          flex-direction: column;
          gap: 26px;
        }

        .wl-body p {
          margin: 0;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: 21px;
          line-height: 1.7;
          color: var(--text-soft);
          font-weight: 400;
        }

        .wl-body p:first-child {
          color: var(--text);
        }

        .wl-pw {
          display: inline-block;
          will-change: transform, opacity, filter;
        }

        /* Divider */

        .wl-rule {
          width: 56px;
          margin: 52px 0 30px;
          height: 1px;
          background: linear-gradient(90deg, var(--glow), transparent);
        }

        /* Button */

        .wl-btn {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 14px;
          padding: 15px 28px 15px 30px;
          border: 1px solid rgba(242, 184, 162, 0.55);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
          color: var(--text);
          font-family: inherit;
          font-size: 15px;
          font-weight: 400;
          letter-spacing: 0.04em;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          box-shadow: 0 0 0 rgba(242, 184, 162, 0);
          transition: background 0.5s ease, color 0.5s ease, box-shadow 0.5s ease;
        }

        .wl-btn:hover,
        .wl-btn:active {
          background: var(--glow);
          color: var(--night-1);
          box-shadow: 0 0 36px rgba(242, 184, 162, 0.45);
        }

        .wl-btn:focus-visible {
          outline: 2px solid var(--glow);
          outline-offset: 4px;
        }

        .wl-btn-label {
          display: inline-flex;
          align-items: baseline;
        }

        .wl-btn .arrow {
          position: relative;
          width: 18px;
          height: 1px;
          background: currentColor;
          flex: none;
          transition: width 0.45s ease;
        }

        .wl-btn .arrow::after {
          content: "";
          position: absolute;
          right: 0;
          top: -3px;
          width: 7px;
          height: 7px;
          border-top: 1px solid currentColor;
          border-right: 1px solid currentColor;
          transform: rotate(45deg);
        }

        .wl-btn:hover .arrow,
        .wl-btn:active .arrow {
          width: 26px !important;
        }

        .wl-foot {
          margin-top: 26px;
          font-size: 11px;
          letter-spacing: 0.26em;
          color: var(--text-faint);
        }

        /* Background animations */

        @keyframes wlDriftA {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(14vmax, 10vmax, 0) scale(1.15);
          }
        }

        @keyframes wlDriftB {
          from {
            transform: translate3d(0, 0, 0) scale(1.1);
          }
          to {
            transform: translate3d(-12vmax, -8vmax, 0) scale(0.95);
          }
        }

        @keyframes wlDriftC {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(10vmax, -12vmax, 0) scale(1.2);
          }
        }

        @keyframes wlTwinkle {
          0%, 100% {
            opacity: 0.12;
            transform: scale(0.8);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.25);
          }
        }

        @media (min-width: 768px) {
          .wl-inner {
            max-width: 580px;
            padding-left: 48px;
            padding-right: 48px;
          }

          .wl-body p {
            font-size: 23px;
          }
        }

        @media (max-width: 600px) {
          .wl {
            background-attachment: scroll;
          }

          .wl-orb {
            filter: blur(28px);
          }

          .wl-btn {
            -webkit-backdrop-filter: none;
            backdrop-filter: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wl *,
          .wl::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="wl">

        {/* Dreamy sky */}

        <div className="wl-sky" aria-hidden="true">
          <div className="wl-orb a" />
          <div className="wl-orb b" />
          <div className="wl-orb c" />

          {stars.map((s, i) => (
            <span
              key={i}
              className="wl-star"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>

        <main className="wl-inner">

          {/* Eyebrow */}

          <motion.div
            className="wl-eyebrow"
            variants={stagger(0.035, 0.2)}
            initial={init}
            animate="show"
          >
            {eyebrowChars.flatMap((ch, i) =>
              ch === " "
                ? [" "]
                : [
                    <motion.span
                      className="wl-el"
                      key={i}
                      variants={letterSoft}
                    >
                      {ch}
                    </motion.span>,
                  ]
            )}
          </motion.div>

          {/* Heading */}

          <motion.h1
            className="wl-title"
            variants={stagger(0.12, 0.5)}
            initial={init}
            animate="show"
          >
            {headingWords.flatMap((w, i) => [
              i > 0 ? " " : null,

              <span className="wl-wmask" key={i}>
                <motion.span
                  className={`wl-w${w.italic ? " em" : ""}`}
                  variants={maskRise}
                >
                  {w.text}
                </motion.span>
              </span>,
            ])}
          </motion.h1>

          {/* Body paragraphs */}

          <div className="wl-body">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={stagger(0.03, i === 0 ? 1.1 : 0.05)}
                initial={init}
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
              >
                {p
                  .split(/(\s+)/)
                  .filter(Boolean)
                  .flatMap((token, j) =>
                    /^\s+$/.test(token)
                      ? [" "]
                      : [
                          <motion.span
                            className="wl-pw"
                            key={j}
                            variants={wordSoft}
                          >
                            {token}
                          </motion.span>,
                        ]
                  )}
              </motion.p>
            ))}
          </div>

          {/* Divider */}

          <motion.div
            className="wl-rule"
            variants={ruleDraw}
            initial={init}
            whileInView="show"
            viewport={{ once: true, amount: 1 }}
          />

          {/* Continue button */}

          <motion.button
            type="button"
            className="wl-btn"
            variants={rise}
            initial={init}
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            onClick={onContinue}
            whileTap={{ scale: 0.98 }}
          >
            <span className="wl-btn-label">{button}</span>
            <span className="arrow" aria-hidden="true" />
          </motion.button>

          {/* Footer */}

          <motion.div
            className="wl-foot"
            variants={rise}
            initial={init}
            whileInView="show"
            viewport={{ once: true, amount: 1 }}
          >
            {footnote}
          </motion.div>

        </main>
      </section>
    </>
  );
}

export default Welcome;
