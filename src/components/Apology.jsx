import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Apology screen v2 — "Rainy Window" (mobile first).
 *
 * A completely different mood from the Welcome screen:
 *   • deep teal / ink-green night (not purple), with a misty aqua glow
 *   • soft rain streaks drifting down the "glass"
 *   • big, tight, left-aligned serif heading — each line indented differently
 *   • handwritten (Caveat) whisper above the heading and a hand-drawn
 *     underline that draws itself under the closing note
 *   • body copy in Newsreader — slightly loose, easy to read for long text
 *   • thumb-friendly bottom bar with the button always in reach
 *
 * Props:
 *   - onContinue : called when the button is tapped
 *   - whisper    : tiny handwritten line above the heading
 *   - heading    : use "\n" for line breaks, *…* for coral italic words
 *   - paragraphs : array of strings — add as many as you like
 *   - note       : handwritten closing line ("" to hide)
 *   - button     : button label
 */

const EASE = [0.22, 0.61, 0.36, 1];

const stagger = (child, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: child, delayChildren: delay } },
});

const maskRise = {
  hidden: { y: "118%", rotate: 3 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE } },
};
const wordFade = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};
const whisperIn = {
  hidden: { opacity: 0, y: 10, rotate: -6 },
  show: { opacity: 1, y: 0, rotate: -3, transition: { duration: 1.1, ease: EASE } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};
const drawLine = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.4, ease: EASE, delay: 0.5 } },
};

/* heading → lines → words  ( "\n" = new line, *…* = coral italic ) */
function parseHeading(text) {
  return text.split("\n").map((line) => {
    const words = [];
    line
      .split(/(\*[^*]+\*)/)
      .filter(Boolean)
      .forEach((tok) => {
        const italic = tok.startsWith("*") && tok.endsWith("*");
        const inner = italic ? tok.slice(1, -1) : tok;
        inner.split(/\s+/).filter(Boolean).forEach((w) => words.push({ text: w, italic }));
      });
    return words;
  });
}

/* deterministic raindrops */
function makeDrops(n) {
  let s = 23;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: n }, () => ({
    left: rnd() * 100,
    height: 50 + rnd() * 110,
    dur: 5 + rnd() * 7,
    delay: -rnd() * 12,
    opacity: 0.08 + rnd() * 0.16,
  }));
}

function ApologyRain({
  onContinue,
  whisper = "psst… this one's for you",
  heading = "Before\nanything,\n*I'm sorry.*",
  paragraphs = [
    "I know that sometimes words fall short, and things don't always go the way we wish they would.",
    "If I've ever hurt you, disappointed you, or made you feel less important, I'm genuinely sorry.",
    "I may not always express everything perfectly, but that doesn't mean you don't matter to me.",
  ],
  note = "You deserve honesty, care and happiness.",
  button = "There's more I want to say",
}) {
  const reduce = useReducedMotion();
  const drops = useMemo(() => makeDrops(26), []);
  const lines = parseHeading(heading);
  const init = reduce ? false : "hidden";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Caveat:wght@500;600&display=swap');

        .ar {
          --abyss:  #071C1D;
          --teal:   #0E3A3B;
          --teal-2: #14504F;
          --mist:   #BFE6DB;
          --coral:  #FF8F73;
          --cream:  #F8ECDD;
          --cream-soft: rgba(248, 236, 221, 0.78);

          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          overflow-x: hidden;
          display: flex;
          justify-content: center;
          background:
            radial-gradient(80% 50% at 85% 0%, rgba(191, 230, 219, 0.22) 0%, transparent 65%),
            radial-gradient(90% 55% at 0% 100%, rgba(86, 241, 241, 0.75) 0%, transparent 65%),
            linear-gradient(175deg, var(--teal) 0%, var(--abyss) 70%);
          background-attachment: fixed;
          color: var(--cream);
          font-family: "Newsreader", Georgia, serif;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        /* ---- rain on the glass ---- */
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
          background: linear-gradient(180deg, transparent, rgba(191, 230, 219, 0.9));
          animation: arFall linear infinite;
          will-change: transform;
        }
        .ar-mist {
          position: absolute;
          width: 70vmax; height: 70vmax;
          right: -35vmax; top: -25vmax;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(191, 230, 219, 0.25), transparent 65%);
          filter: blur(60px);
          animation: arMist 18s ease-in-out infinite alternate;
        }
        .ar::after {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          background: radial-gradient(130% 90% at 50% 30%, transparent 55%, rgba(3, 14, 15, 0.55) 100%);
        }

        .ar-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 460px;
          padding:
            calc(max(36px, env(safe-area-inset-top)) + 36px) 24px
            calc(max(24px, env(safe-area-inset-bottom)) + 150px);
        }

        /* ---- whisper ---- */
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

        /* ---- heading ---- */
        .ar-title {
          margin: 0;
          font-family: "DM Serif Display", Georgia, serif;
          font-weight: 400;
          font-size: clamp(60px, 19vw, 92px);
          line-height: 0.96;
          letter-spacing: -0.035em;
          color: var(--cream);
        }
        .ar-line { display: block; }
        .ar-line:nth-child(2) { padding-left: 0.9em; }
        .ar-line:nth-child(3) { padding-left: 0.3em; }
        .ar-wmask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding: 0 0.05em 0.2em;
          margin: 0 -0.05em -0.2em 0;
        }
        .ar-w { display: inline-block; will-change: transform; transform-origin: left bottom; }
        .ar-w.em { font-style: italic; color: var(--coral); }

        /* ---- body ---- */
        .ar-body {
          margin-top: 44px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-left: 18px;
          border-left: 1px solid rgba(191, 230, 219, 0.22);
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
        .ar-pw { display: inline-block; will-change: transform, opacity; }

        /* ---- handwritten note ---- */
        .ar-note {
          margin-top: 54px;
          transform: rotate(-2deg);
          transform-origin: left center;
        }
        .ar-note-text {
          margin: 0;
          font-family: "Caveat", cursive;
          font-weight: 600;
          font-size: 36px;
          line-height: 1.15;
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

        /* ---- bottom bar (thumb zone) ---- */
        .ar-bar {
          position: fixed;
          left: 0; right: 0; bottom: 0;
          z-index: 5;
          display: flex;
          justify-content: center;
          padding: 40px 20px calc(max(18px, env(safe-area-inset-bottom)) + 4px);
          background: linear-gradient(180deg, rgba(7, 28, 29, 0) 0%, rgba(7, 28, 29, 0.92) 55%);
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
          color: #2A0F08;
          font-family: "Newsreader", Georgia, serif;
          font-size: 18px;
          font-weight: 500;
          letter-spacing: 0.005em;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          box-shadow: 0 12px 32px rgba(255, 143, 115, 0.3), 0 2px 0 rgba(255, 255, 255, 0.25) inset;
          transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
        }
        .ar-btn:hover { background: #FFA088; box-shadow: 0 14px 38px rgba(255, 143, 115, 0.45); }
        .ar-btn:focus-visible { outline: 2px solid var(--mist); outline-offset: 3px; }
        .ar-btn .go {
          flex: none;
          width: 34px; height: 34px;
          border-radius: 50%;
          background: #2A0F08;
          color: var(--coral);
          display: grid;
          place-items: center;
          font-size: 17px;
          line-height: 1;
          transition: transform 0.35s ease;
        }
        .ar-btn:hover .go { transform: translateX(4px); }

        @keyframes arFall {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-4vw, 150vh, 0); }
        }
        @keyframes arMist {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to   { transform: translate3d(-8vmax, 8vmax, 0) scale(1.12); }
        }

        @media (min-width: 768px) {
          .ar-inner { max-width: 600px; padding-left: 48px; padding-right: 48px; }
          .ar-body p { font-size: 21px; }
          .ar-body p:first-child { font-size: 25px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ar *, .ar::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="ar">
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
          {/* handwritten whisper */}
          <motion.span
            className="ar-whisper"
            variants={whisperIn}
            initial={init}
            animate="show"
            transition={{ delay: 0.3 }}
          >
            {whisper}
          </motion.span>

          {/* heading — lines, each word rises from a mask */}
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

          {/* body — scroll reveal */}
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
                          <motion.span className="ar-pw" key={j} variants={wordFade}>
                            {token}
                          </motion.span>,
                        ]
                  )}
              </motion.p>
            ))}
          </div>

          {/* handwritten note with self-drawing underline */}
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
                  stroke="#FF8F73"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  variants={drawLine}
                />
              </svg>
            </motion.div>
          )}
        </main>

        {/* thumb-zone button */}
        <div className="ar-bar">
          <motion.button
            type="button"
            className="ar-btn"
            onClick={onContinue}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 2.2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>{button}</span>
            <span className="go" aria-hidden="true">→</span>
          </motion.button>
        </div>
      </section>
    </>
  );
}

export default ApologyRain;