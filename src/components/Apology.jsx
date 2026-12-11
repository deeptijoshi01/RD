
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";

const EASE = [0.22, 0.61, 0.36, 1];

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
  hidden: { y: "118%", rotate: 3 },
  show: {
    y: "0%",
    rotate: 0,
    transition: { duration: 1.1, ease: EASE },
  },
};

const wordFade = {
  hidden: { opacity: 0, x: -6 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const whisperIn = {
  hidden: { opacity: 0, y: 10, rotate: -6 },
  show: {
    opacity: 1,
    y: 0,
    rotate: -3,
    transition: { duration: 1.1, ease: EASE },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE },
  },
};

const drawLine = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: EASE, delay: 0.5 },
  },
};

/* Heading parser */

function parseHeading(text) {
  return text.split("\n").map((line) => {
    const words = [];

    line
      .split(/(\*[^*]+\*)/)
      .filter(Boolean)
      .forEach((tok) => {
        const italic = tok.startsWith("*") && tok.endsWith("*");
        const inner = italic ? tok.slice(1, -1) : tok;

        inner.split(/\s+/).filter(Boolean).forEach((w) => {
          words.push({ text: w, italic });
        });
      });

    return words;
  });
}

/* Soft falling rain particles */

function makeDrops(n) {
  let s = 23;

  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  return Array.from({ length: n }, () => ({
    left: rnd() * 100,
    height: 50 + rnd() * 110,
    dur: 7 + rnd() * 7,
    delay: -rnd() * 12,
    opacity: 0.04 + rnd() * 0.09,
  }));
}

function ApologyRain({
  onContinue,

  whisper = "something I really want you to know...",

  heading = "I'm sorry for\n*Everything*",

  paragraphs = [
    "I know that sometimes words fall short, and things don't always go the way we wish they would.",

    "I'm sorry for everything. I'm sorry for the things I've done that hurt you, for the moments I didn't understand your feelings, and for not taking certain things seriously when I should have.",

    "I'm sorry for every mistake I've made, every time I made you feel unheard, and for all the little things that may have hurt you along the way.",

    "But this time, I truly mean it when I say I'm sorry. I'm not saying these words just to make things okay for a moment. I genuinely want to understand, improve, and take things seriously from now on.",

    "I know words alone cannot fix everything, and I don't expect them to. I want my actions to show you that I mean what I'm saying.",

    "I just don't want to lose you. You matter to me, more than I sometimes manage to express.",

    "I'm not promising to be perfect. I'm promising to be more aware, more understanding, and to never take your feelings lightly.",
  ],

  note = "I'm truly sorry. And I hope you can feel how much I mean it.",

  button = "There's more I want to say",
}) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const drops = useMemo(() => makeDrops(mobile ? 12 : 26), [mobile]);
  const lines = parseHeading(heading);
  const init = reduce ? false : "hidden";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Caveat:wght@500;600&display=swap');

        .ar {
          --abyss: #103B35;
          --teal: #17645A;
          --teal-2: #238174;
          --mist: #C9F0DE;
          --coral: #FF947E;
          --cream: #FFF5E9;
          --cream-soft: rgba(255, 245, 233, 0.88);

          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          overflow-x: hidden;
          display: flex;
          justify-content: center;

          background:
            radial-gradient(
              90% 55% at 85% 5%,
              rgba(255, 177, 153, 0.35) 0%,
              transparent 65%
            ),
            radial-gradient(
              85% 65% at 0% 85%,
              rgba(104, 218, 188, 0.42) 0%,
              transparent 65%
            ),
            radial-gradient(
              75% 55% at 100% 90%,
              rgba(255, 177, 153, 0.18) 0%,
              transparent 70%
            ),
            linear-gradient(
              155deg,
              #15544D 0%,
              #17645A 48%,
              #103B35 100%
            );

          background-attachment: fixed;
          color: var(--cream);
          font-family: "Newsreader", Georgia, serif;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        /* Background rain and soft glow */

        .ar-glass {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .ar-drop {
          position: absolute;
          top: -20vh;
          width: 1.5px;
          border-radius: 2px;
          background: linear-gradient(
            180deg,
            transparent,
            rgba(201, 240, 222, 0.8)
          );
          animation: arFall linear infinite;
          will-change: transform;
        }

        .ar-mist {
          position: absolute;
          width: 75vmax;
          height: 75vmax;
          right: -35vmax;
          top: -25vmax;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(255, 190, 165, 0.28),
            transparent 65%
          );

          filter: blur(60px);
          animation: arMist 18s ease-in-out infinite alternate;
        }

        .ar::after {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;

          background: radial-gradient(
            130% 90% at 50% 30%,
            transparent 65%,
            rgba(7, 38, 33, 0.22) 100%
          );
        }

        /* Main content */

        .ar-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 460px;

          padding:
            calc(max(36px, env(safe-area-inset-top)) + 36px)
            24px
            calc(max(24px, env(safe-area-inset-bottom)) + 150px);
        }

        /* Whisper */

        .ar-whisper {
          display: inline-block;
          font-family: "Caveat", cursive;
          font-weight: 500;
          font-size: 28px;
          line-height: 1;
          color: var(--coral);
          margin-bottom: 18px;
          transform-origin: left center;
        }

        /* Heading */

        .ar-title {
          margin: 0;
          font-family: "DM Serif Display", Georgia, serif;
          font-weight: 400;
          font-size: clamp(58px, 18vw, 88px);
          line-height: 0.98;
          letter-spacing: -0.035em;
          color: var(--cream);
        }

        .ar-line {
          display: block;
        }

        .ar-line:nth-child(2) {
          padding-left: 0.9em;
        }

        .ar-line:nth-child(3) {
          padding-left: 0.3em;
        }

        .ar-wmask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding: 0 0.05em 0.2em;
          margin: 0 -0.05em -0.2em 0;
        }

        .ar-w {
          display: inline-block;
          will-change: transform;
          transform-origin: left bottom;
        }

        .ar-w.em {
          font-style: italic;
          color: var(--coral);
        }

        /* Paragraphs */

        .ar-body {
          margin-top: 42px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-left: 18px;
          border-left: 1px solid rgba(201, 240, 222, 0.3);
        }

        .ar-body p {
          margin: 0;
          font-size: 19px;
          line-height: 1.78;
          letter-spacing: 0.006em;
          color: var(--cream-soft);
          font-weight: 400;
        }

        .ar-body p:first-child {
          font-size: 22px;
          line-height: 1.6;
          color: var(--cream);
        }

        .ar-pw {
          display: inline-block;
          will-change: transform, opacity;
        }

        /* Handwritten closing note */

        .ar-note {
          margin-top: 54px;
          transform: rotate(-2deg);
          transform-origin: left center;
        }

        .ar-note-text {
          margin: 0;
          font-family: "Caveat", cursive;
          font-weight: 600;
          font-size: 34px;
          line-height: 1.2;
          letter-spacing: 0.01em;
          color: var(--mist);
        }

        .ar-underline {
          display: block;
          width: min(300px, 80%);
          height: 14px;
          margin-top: 6px;
          overflow: visible;
        }

        /* Bottom button */

        .ar-bar {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 5;

          display: flex;
          justify-content: center;

          padding:
            40px 20px
            calc(max(18px, env(safe-area-inset-bottom)) + 4px);

          background: linear-gradient(
            180deg,
            rgba(16, 59, 53, 0) 0%,
            rgba(16, 59, 53, 0.94) 65%
          );

          pointer-events: none;
        }

        .ar-btn {
          pointer-events: auto;
          width: 100%;
          max-width: 420px;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;

          padding: 18px 22px 18px 26px;
          border: 0;
          border-radius: 18px;

          background: var(--coral);
          color: #35170F;

          font-family: "Newsreader", Georgia, serif;
          font-size: 18px;
          font-weight: 500;
          letter-spacing: 0.005em;

          cursor: pointer;
          -webkit-tap-highlight-color: transparent;

          box-shadow:
            0 12px 32px rgba(255, 148, 126, 0.28),
            0 2px 0 rgba(255, 255, 255, 0.25) inset;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            background 0.3s ease;
        }

        .ar-btn:hover {
          background: #FFAA96;
          box-shadow: 0 14px 38px rgba(255, 148, 126, 0.4);
        }

        .ar-btn:focus-visible {
          outline: 2px solid var(--mist);
          outline-offset: 3px;
        }

        .ar-btn .go {
          flex: none;
          width: 34px;
          height: 34px;
          border-radius: 50%;

          background: #35170F;
          color: var(--coral);

          display: grid;
          place-items: center;

          font-size: 17px;
          line-height: 1;

          transition: transform 0.35s ease;
        }

        .ar-btn:hover .go {
          transform: translateX(4px);
        }

        /* Animations */

        @keyframes arFall {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-4vw, 150vh, 0);
          }
        }

        @keyframes arMist {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(-8vmax, 8vmax, 0) scale(1.12);
          }
        }

        /* Desktop */

        @media (min-width: 768px) {
          .ar-inner {
            max-width: 600px;
            padding-left: 48px;
            padding-right: 48px;
          }

          .ar-body p {
            font-size: 21px;
          }

          .ar-body p:first-child {
            font-size: 25px;
          }
        }

        /* Mobile */

        @media (max-width: 480px) {
          .ar-inner {
            padding-left: 22px;
            padding-right: 22px;
          }

          .ar-title {
            font-size: clamp(54px, 17vw, 76px);
          }

          .ar-body p {
            font-size: 18px;
          }

          .ar-body p:first-child {
            font-size: 21px;
          }

          .ar-note-text {
            font-size: 31px;
          }
        }

        @media (max-width: 600px) {
          .ar {
            background-attachment: scroll;
          }

          .ar-mist {
            filter: blur(24px);
            opacity: 0.75;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar *,
          .ar::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="ar">

        {/* Background */}

        <div className="ar-glass" aria-hidden="true">
          <div className="ar-mist" />

          {drops.map((d, i) => (
            <span
              key={i}
              className="ar-drop"
              style={{
                left: `${d.left}%`,
                height: d.height,
                opacity: d.opacity,
                animationDuration: `${d.dur}s`,
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}
        </div>

        <main className="ar-inner">

          {/* Whisper */}

          <motion.span
            className="ar-whisper"
            variants={whisperIn}
            initial={init}
            animate="show"
            transition={{ delay: 0.3 }}
          >
            {whisper}
          </motion.span>

          {/* Heading */}

          <motion.h1
            className="ar-title"
            variants={stagger(0.14, 0.7)}
            initial={init}
            animate="show"
          >
            {lines.map((words, li) => (
              <span className="ar-line" key={li}>
                {words.flatMap((w, wi) => [
                  wi > 0 ? " " : null,

                  <span className="ar-wmask" key={wi}>
                    <motion.span
                      className={`ar-w${w.italic ? " em" : ""}`}
                      variants={maskRise}
                    >
                      {w.text}
                    </motion.span>
                  </span>,
                ])}
              </span>
            ))}
          </motion.h1>

          {/* Apology paragraphs */}

          <div className="ar-body">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={stagger(0.028, i === 0 ? 1.7 : 0.05)}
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
                            className="ar-pw"
                            key={j}
                            variants={wordFade}
                          >
                            {token}
                          </motion.span>,
                        ]
                  )}
              </motion.p>
            ))}
          </div>

          {/* Closing handwritten note */}

          {note && (
            <motion.div
              className="ar-note"
              variants={fadeUp}
              initial={init}
              whileInView="show"
              viewport={{ once: true, amount: 0.8 }}
            >
              <p className="ar-note-text">{note}</p>

              <svg
                className="ar-underline"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M3 9 C 45 2, 95 13, 150 6 S 245 10, 297 4"
                  fill="none"
                  stroke="#FF947E"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  variants={drawLine}
                />
              </svg>
            </motion.div>
          )}

        </main>

        {/* Bottom button */}

        <div className="ar-bar">
          <motion.button
            type="button"
            className="ar-btn"
            onClick={onContinue}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: EASE,
              delay: 2.2,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <span>{button}</span>
            <span className="go" aria-hidden="true">
              →
            </span>
          </motion.button>
        </div>

      </section>
    </>
  );
}

export default ApologyRain;
