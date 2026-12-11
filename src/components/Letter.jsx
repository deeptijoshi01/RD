
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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

const inkWord = {
  hidden: { opacity: 0, filter: "blur(3px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const drawPath = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 1.4,
      ease: EASE,
      delay: 0.3,
    },
  },
};

/* Floating embers */

function makeEmbers(n) {
  let s = 31;

  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  return Array.from({ length: n }, () => ({
    left: rnd() * 100,
    size: 2 + rnd() * 3,
    dur: 14 + rnd() * 14,
    delay: -rnd() * 24,
    drift: (rnd() - 0.5) * 12,
  }));
}

function Letter({
  onContinue,

  hint = "tap to open",

  greeting = "To my favourite\nhuman…",

  paragraphs = [
    "You are honestly the best thing that has ever happened to me. I don't think you realise how special you are to me and how much happiness your presence brings into my life.",

    "I want to see you genuinely happy. I want to see you achieve everything you've ever dreamed of. I want to watch you become successful, reach great heights, and make yourself proud. I know you are capable of so much, and I will always be cheering for you.",

    "You are my world. And yes, even though we fight a lot, argue over silly things, annoy each other and sometimes drive each other crazy, I still cannot imagine my life without you. Because at the end of the day, you are the person I want to share all my little and big moments with.",

    "I want to celebrate your smallest achievements, support you through your toughest days, laugh with you over the most ridiculous things, and make countless beautiful memories together.",

    "And just so you know, you are the KING of my little kingdom, and obviously, I am your QUEEN. So please remember that your kingdom comes with one permanent queen, unlimited love, occasional drama, and a lifetime supply of bossing you around. 😂👑",

    "Jokes apart, I genuinely want to see you happy, healthy, peaceful and incredibly successful. I hope life gives you everything your heart wishes for, because you deserve so many beautiful things.",

    "No matter how many fights we have, you will always hold a very special place in my heart. I am grateful that you are a part of my life, and I hope we keep growing, laughing, learning and choosing each other.",
  ],

  signature = "Forever your queen. ♡",

  ps = "I love you, Babyyyyy. ❤️",

  button = "A little more for you",
}) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const embers = useMemo(() => makeEmbers(mobile ? 8 : 18), [mobile]);

  const [stage, setStage] = useState("envelope");
  const [opening, setOpening] = useState(false);

  const init = reduce ? false : "hidden";

  useEffect(() => {
    if (!opening) return;

    const t = setTimeout(
      () => setStage("letter"),
      reduce ? 0 : 2100
    );

    return () => clearTimeout(t);
  }, [opening, reduce]);

  const greetingLines = greeting.split("\n");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Homemade+Apple&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

        .lt {
          --wine-1: #1A0710;
          --wine-2: #33101F;
          --wine-3: #4A1830;
          --amber: #FFB86B;
          --paper-1: #F9EFE2;
          --paper-2: #F0DFCB;
          --env-back: #CDB296;
          --env-front: #E8D3BB;
          --ink: #3A2822;
          --ink-soft: #5A433A;
          --rose: #8A2447;

          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          overflow-x: hidden;

          background:
            radial-gradient(
              70% 45% at 50% 105%,
              rgba(255, 184, 107, 0.32) 0%,
              transparent 70%
            ),
            radial-gradient(
              90% 60% at 100% 0%,
              rgba(138, 36, 71, 0.4) 0%,
              transparent 65%
            ),
            linear-gradient(
              180deg,
              var(--wine-3) 0%,
              var(--wine-2) 45%,
              var(--wine-1) 100%
            );

          background-attachment: fixed;
          font-family: "EB Garamond", Georgia, serif;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        /* Candle background */

        .lt-room {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .lt-candle {
          position: absolute;
          left: 50%;
          bottom: -30vh;
          width: 110vmax;
          height: 70vmax;
          margin-left: -55vmax;

          background: radial-gradient(
            ellipse at center,
            rgba(255, 184, 107, 0.2),
            transparent 62%
          );

          animation: ltFlicker 4.5s ease-in-out infinite;
        }

        .lt-ember {
          position: absolute;
          bottom: -10px;
          border-radius: 50%;
          background: var(--amber);
          box-shadow: 0 0 8px 2px rgba(255, 184, 107, 0.6);
          opacity: 0;
          animation: ltRise linear infinite;
        }

        .lt::after {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;

          background: radial-gradient(
            120% 90% at 50% 45%,
            transparent 50%,
            rgba(8, 2, 5, 0.6) 100%
          );
        }

        .lt-stage {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Envelope */

        .lt-env-stage {
          justify-content: center;
          padding: 40px 20px;
        }

        .lt-env-btn {
          position: relative;
          width: min(84vw, 360px);
          aspect-ratio: 3 / 2;
          padding: 0;
          border: 0;
          background: none;
          cursor: pointer;
          perspective: 900px;
          -webkit-tap-highlight-color: transparent;
          filter: drop-shadow(0 24px 30px rgba(0, 0, 0, 0.55));
        }

        .lt-env-btn:focus-visible {
          outline: 2px solid var(--amber);
          outline-offset: 10px;
          border-radius: 6px;
        }

        .lt-env-btn > * {
          position: absolute;
        }

        .lt-env-back {
          inset: 0;
          background: var(--env-back);
          border-radius: 4px;
        }

        .lt-env-sheet {
          left: 6%;
          width: 88%;
          top: 6%;
          height: 92%;
          border-radius: 3px;

          background:
            repeating-linear-gradient(
              180deg,
              transparent 0 15px,
              rgba(138, 36, 71, 0.16) 15px 16px
            ),
            linear-gradient(
              180deg,
              var(--paper-1),
              var(--paper-2)
            );

          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.18);
        }

        .lt-env-front {
          inset: 0;
          border-radius: 4px;

          background:
            linear-gradient(
              160deg,
              rgba(255, 255, 255, 0.3),
              transparent 45%
            ),
            var(--env-front);

          clip-path: polygon(
            0 0,
            50% 58%,
            100% 0,
            100% 100%,
            0 100%
          );
        }

        .lt-env-flap {
          left: 0;
          top: 0;
          width: 100%;
          height: 58%;
          transform-origin: 50% 0;
          backface-visibility: hidden;

          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.28),
              transparent 60%
            ),
            #DCC3A8;

          clip-path: polygon(0 0, 100% 0, 50% 100%);
        }

        .lt-seal {
          left: 50%;
          top: 58%;
          width: 62px;
          height: 62px;
          margin: -31px 0 0 -31px;
          border-radius: 50%;

          background: radial-gradient(
            circle at 35% 30%,
            #C23A62 0%,
            var(--rose) 45%,
            #5E1631 100%
          );

          box-shadow:
            inset 0 -4px 8px rgba(0, 0, 0, 0.35),
            inset 0 3px 6px rgba(255, 190, 210, 0.35),
            0 4px 10px rgba(0, 0, 0, 0.4);

          display: grid;
          place-items: center;
        }

        .lt-seal::before {
          content: "";
          position: absolute;
          inset: 7px;
          border-radius: 50%;
          border: 1px solid rgba(255, 210, 220, 0.35);
        }

        .lt-hint {
          margin-top: 34px;
          font-style: italic;
          font-size: 17px;
          letter-spacing: 0.16em;
          color: rgba(249, 239, 226, 0.75);
          animation: ltPulse 3s ease-in-out infinite;
        }

        /* Letter paper */

        .lt-letter-stage {
          padding:
            calc(max(28px, env(safe-area-inset-top)) + 12px)
            14px
            calc(max(28px, env(safe-area-inset-bottom)) + 28px);
        }

        .lt-paper {
          position: relative;
          width: 100%;
          max-width: 540px;
          padding: 42px 26px 32px;
          border-radius: 3px;

          background:
            radial-gradient(
              120% 80% at 50% 0%,
              rgba(255, 255, 255, 0.35),
              transparent 60%
            ),
            linear-gradient(
              180deg,
              var(--paper-1) 0%,
              var(--paper-2) 100%
            );

          box-shadow:
            0 30px 60px rgba(0, 0, 0, 0.55),
            inset 0 0 70px rgba(160, 105, 60, 0.2);

          color: var(--ink);
        }

        .lt-paper::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0.07;
          mix-blend-mode: multiply;

          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
        }

        .lt-tape {
          position: absolute;
          top: -13px;
          width: 96px;
          height: 28px;
          background: rgba(255, 206, 150, 0.55);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
          backdrop-filter: blur(1px);
        }

        .lt-tape.l {
          left: 18px;
          transform: rotate(-7deg);
        }

        .lt-tape.r {
          right: 18px;
          transform: rotate(6deg);
        }

        /* Greeting */

        .lt-greet {
          margin: 0 0 24px;
          font-family: "Homemade Apple", cursive;
          font-weight: 400;
          font-size: clamp(25px, 7.4vw, 34px);
          line-height: 1.55;
          color: var(--rose);
        }

        .lt-greet span {
          display: block;
        }

        .lt-greet span:nth-child(2) {
          padding-left: 1.1em;
        }

        /* Compact letter paragraphs */

        .lt-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .lt-body p {
          margin: 0 !important;
          padding: 0 !important;
          min-height: 0;
          font-size: 20px;
          line-height: 1.5;
          letter-spacing: 0.012em;
          color: var(--ink);
        }

        .lt-body p:not(:first-child) {
          color: var(--ink-soft);
        }

        .lt-w {
          display: inline;
          will-change: opacity, filter;
        }

        /* Signature */

        .lt-sign {
          margin-top: 28px;
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .lt-sign-text {
          margin: 0;
          font-family: "Homemade Apple", cursive;
          font-size: 22px;
          line-height: 1.4;
          color: var(--rose);
        }

        .lt-heart {
          width: 30px;
          height: 28px;
          flex: none;
          overflow: visible;
        }

        /* P.S. */

        .lt-ps {
          margin: 16px 0 0;
          font-style: italic;
          font-size: 18px;
          line-height: 1.5;
          color: var(--ink-soft);
        }

        /* Continue button */

        .lt-btn {
          margin-top: 28px;
          width: 100%;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;

          padding: 16px 22px 16px 26px;
          border: 0;
          border-radius: 999px;

          background: var(--rose);
          color: #FBEFE3;

          font-family: "EB Garamond", Georgia, serif;
          font-size: 19px;
          font-weight: 500;
          letter-spacing: 0.04em;

          cursor: pointer;
          -webkit-tap-highlight-color: transparent;

          box-shadow:
            0 10px 24px rgba(138, 36, 71, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);

          transition:
            background 0.3s ease,
            box-shadow 0.3s ease;
        }

        .lt-btn:hover {
          background: #A22B55;
          box-shadow: 0 12px 30px rgba(138, 36, 71, 0.55);
        }

        .lt-btn:focus-visible {
          outline: 2px solid var(--ink);
          outline-offset: 3px;
        }

        .lt-btn .go {
          font-size: 20px;
          transition: transform 0.35s ease;
        }

        .lt-btn:hover .go {
          transform: translateX(4px);
        }

        /* Animations */

        @keyframes ltFlicker {
          0%, 100% {
            opacity: 0.85;
            transform: scale(1);
          }

          30% {
            opacity: 1;
            transform: scale(1.04);
          }

          60% {
            opacity: 0.75;
            transform: scale(0.98);
          }
        }

        @keyframes ltRise {
          0% {
            transform: translate3d(0, 0, 0);
            opacity: 0;
          }

          10% {
            opacity: 0.8;
          }

          90% {
            opacity: 0.35;
          }

          100% {
            transform: translate3d(var(--dx, 0), -110vh, 0);
            opacity: 0;
          }
        }

        @keyframes ltPulse {
          0%, 100% {
            opacity: 0.45;
          }

          50% {
            opacity: 1;
          }
        }

        /* Desktop */

        @media (min-width: 768px) {
          .lt-paper {
            max-width: 600px;
            padding: 50px 52px 40px;
          }

          .lt-body {
            gap: 14px;
          }

          .lt-body p {
            font-size: 22px;
            line-height: 1.5;
          }

          .lt-greet {
            font-size: 36px;
            margin-bottom: 26px;
          }
        }

        /* Mobile */

        @media (max-width: 480px) {
          .lt-paper {
            padding: 38px 22px 30px;
          }

          .lt-body {
            gap: 11px;
          }

          .lt-body p {
            font-size: 19px;
            line-height: 1.5;
          }

          .lt-greet {
            margin-bottom: 22px;
          }

          .lt-sign {
            margin-top: 24px;
          }
        }

        @media (max-width: 600px) {
          .lt {
            background-attachment: scroll;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lt *,
          .lt::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="lt">

        {/* Candle-lit background */}

        <div className="lt-room" aria-hidden="true">
          <div className="lt-candle" />

          {embers.map((e, i) => (
            <span
              key={i}
              className="lt-ember"
              style={{
                left: `${e.left}%`,
                width: e.size,
                height: e.size,
                animationDuration: `${e.dur}s`,
                animationDelay: `${e.delay}s`,
                "--dx": `${e.drift}vw`,
              }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* Envelope stage */}

          {stage === "envelope" ? (
            <motion.div
              key="env"
              className="lt-stage lt-env-stage"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                y: 40,
                transition: {
                  duration: 0.7,
                  ease: EASE,
                },
              }}
              transition={{
                duration: 1.2,
                ease: EASE,
              }}
            >
              <motion.button
                type="button"
                className="lt-env-btn"
                aria-label="Open the letter"
                onClick={() => !opening && setOpening(true)}
                animate={
                  opening || reduce
                    ? { y: 0, rotate: 0 }
                    : {
                        y: [0, -8, 0],
                        rotate: [-1.5, -0.5, -1.5],
                      }
                }
                transition={
                  opening || reduce
                    ? { duration: 0.6, ease: EASE }
                    : {
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                whileTap={opening ? undefined : { scale: 0.97 }}
              >
                <div className="lt-env-back" />

                <motion.div
                  className="lt-env-sheet"
                  animate={
                    opening
                      ? { y: "-72%" }
                      : { y: "0%" }
                  }
                  transition={{
                    duration: 1.1,
                    ease: EASE,
                    delay: opening ? 0.75 : 0,
                  }}
                />

                <div className="lt-env-front" />

                <motion.div
                  className="lt-env-flap"
                  animate={
                    opening
                      ? {
                          rotateX: -180,
                          opacity: [1, 1, 0],
                        }
                      : {
                          rotateX: 0,
                          opacity: 1,
                        }
                  }
                  transition={{
                    duration: 0.9,
                    ease: EASE,
                    times: [0, 0.65, 1],
                  }}
                />

                <motion.div
                  className="lt-seal"
                  animate={
                    opening
                      ? {
                          scale: 1.35,
                          opacity: 0,
                        }
                      : {
                          scale: 1,
                          opacity: 1,
                        }
                  }
                  transition={{
                    duration: 0.5,
                    ease: EASE,
                  }}
                >
                  <svg
                    width="24"
                    height="22"
                    viewBox="0 0 24 22"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 21 C 4 14.5, 1 10.5, 1 7 C 1 3.6, 3.7 1.5, 6.6 1.5 C 8.8 1.5, 10.8 2.7, 12 4.8 C 13.2 2.7, 15.2 1.5, 17.4 1.5 C 20.3 1.5, 23 3.6, 23 7 C 23 10.5, 20 14.5, 12 21 Z"
                      fill="rgba(255, 215, 225, 0.85)"
                    />
                  </svg>
                </motion.div>
              </motion.button>

              {hint && (
                <motion.p
                  className="lt-hint"
                  animate={{
                    opacity: opening ? 0 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {hint}
                </motion.p>
              )}
            </motion.div>
          ) : (

            /* Letter stage */

            <motion.div
              key="letter"
              className="lt-stage lt-letter-stage"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.article
                className="lt-paper"
                initial={
                  reduce
                    ? false
                    : {
                        y: "40vh",
                        opacity: 0,
                        rotate: 1.5,
                      }
                }
                animate={{
                  y: 0,
                  opacity: 1,
                  rotate: 0,
                }}
                transition={{
                  duration: 1.3,
                  ease: EASE,
                }}
              >
                <span className="lt-tape l" aria-hidden="true" />
                <span className="lt-tape r" aria-hidden="true" />

                {/* Greeting */}

                <motion.h1
                  className="lt-greet"
                  variants={stagger(0.5, 0.9)}
                  initial={init}
                  animate="show"
                >
                  {greetingLines.map((line, i) => (
                    <motion.span
                      key={i}
                      variants={fadeUp}
                    >
                      {line}
                    </motion.span>
                  ))}
                </motion.h1>

                {/* Letter paragraphs */}

                <div className="lt-body">
                  {paragraphs.map((p, i) => (
                    <motion.p
                      key={i}
                      variants={stagger(
                        0.012,
                        i === 0 ? 1.4 : 0.03
                      )}
                      initial={init}
                      whileInView="show"
                      viewport={{
                        once: true,
                        amount: 0.15,
                      }}
                    >
                      {p
                        .split(/(\s+)/)
                        .filter(Boolean)
                        .flatMap((tok, j) =>
                          /^\s+$/.test(tok)
                            ? [" "]
                            : [
                                <motion.span
                                  className="lt-w"
                                  key={j}
                                  variants={inkWord}
                                >
                                  {tok}
                                </motion.span>,
                              ]
                        )}
                    </motion.p>
                  ))}
                </div>

                {/* Signature */}

                <motion.div
                  className="lt-sign"
                  variants={stagger(0.2)}
                  initial={init}
                  whileInView="show"
                  viewport={{
                    once: true,
                    amount: 0.8,
                  }}
                >
                  <motion.p
                    className="lt-sign-text"
                    variants={fadeUp}
                  >
                    {signature}
                  </motion.p>

                  <svg
                    className="lt-heart"
                    viewBox="0 0 24 22"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M12 21 C 4 14.5, 1 10.5, 1 7 C 1 3.6, 3.7 1.5, 6.6 1.5 C 8.8 1.5, 10.8 2.7, 12 4.8 C 13.2 2.7, 15.2 1.5, 17.4 1.5 C 20.3 1.5, 23 3.6, 23 7 C 23 10.5, 20 14.5, 12 21 Z"
                      fill="none"
                      stroke="#8A2447"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      variants={drawPath}
                    />
                  </svg>
                </motion.div>

                {/* P.S. */}

                {ps && (
                  <motion.p
                    className="lt-ps"
                    variants={fadeUp}
                    initial={init}
                    whileInView="show"
                    viewport={{
                      once: true,
                      amount: 0.8,
                    }}
                  >
                    P.S. {ps}
                  </motion.p>
                )}

                {/* Continue button */}

                <motion.button
                  type="button"
                  className="lt-btn"
                  variants={fadeUp}
                  initial={init}
                  whileInView="show"
                  viewport={{
                    once: true,
                    amount: 0.8,
                  }}
                  onClick={onContinue}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{button}</span>
                  <span className="go" aria-hidden="true">
                    →
                  </span>
                </motion.button>

              </motion.article>
            </motion.div>
          )}

        </AnimatePresence>
      </section>
    </>
  );
}

export default Letter;
