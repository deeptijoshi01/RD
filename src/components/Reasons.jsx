
import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";
import createSeededRandom from "../utils/createSeededRandom";

/* Reasons why I love you */

const reasons = [
  {
    title: "Your smile",
    message:
      "Your smile is honestly my favourite sight. It has this magical way of making my bad days better. SO KEEP SMILLING. I love seeing you happy, and your smile is the best proof of that.",
  },
  {
    title: "Your heart",
    message:
      "I love the person you are from the inside. Your kindness, your care, your little gestures and the way you make people feel special. You have a beautiful heart, and I feel lucky to know it.",
  },
  {
    title: "Your ridiculously attractive physique 😉",
    message:
      "Okay, let's be honest... how am I supposed to ignore that handsome face and that absolutely unfair physique of yours? You're seriously distracting, and I am not even trying to hide it. 😂❤️",
  },
  {
    title: "Your laugh",
    message:
      "I love hearing you laugh. Especially when you're laughing so hard that you can't even explain what's funny. I hope I get to be a reason behind that laugh, again and again.",
  },
  {
    title: "Your ambition",
    message:
      "I love how much you are capable of and the person you are becoming. I want to see you achieve every single dream you have. I'll always be your biggest cheerleader, celebrating every little and big success.",
  },
  {
    title: "Your everything",
    message:
      "And last, but definitely not least... EVERYTHING about you. Your smile, your flaws, your habits, your silly moods, your little imperfections, even the things that annoy me sometimes. I honestly can't count all the things I love about you. There are simply too many. And every day, I find another little reason to fall for you. ❤️",
  },
];

/* Heart constellation */

const stars = [
  { x: 100, y: 168 },
  { x: 34, y: 100 },
  { x: 58, y: 44 },
  { x: 100, y: 74 },
  { x: 142, y: 44 },
  { x: 166, y: 100 },
];

function Reasons({ onContinue, name = "my favourite person" }) {
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();

  const last = reasons.length - 1;
  const finished = current === last;

  const sky = useMemo(
    () => {
      const random = createSeededRandom(23);
      return Array.from({ length: mobile ? 28 : 70 }, (_, i) => ({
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

  const handleNext = () => {
    if (!finished) {
      setCurrent((c) => c + 1);
    } else {
      onContinue?.();
    }
  };

  const handleBack = () => {
    setCurrent((c) => Math.max(0, c - 1));
  };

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
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 20px;
          overflow: hidden;
          color: var(--ink);
          font-family: "Fraunces", Georgia, serif;

          background:
            radial-gradient(
              ellipse 70% 50% at 50% 105%,
              rgba(255,143,171,.28),
              transparent 70%
            ),
            radial-gradient(
              ellipse 80% 60% at 50% 0%,
              var(--dusk),
              transparent 70%
            ),
            var(--night);
        }

        .rs-sky {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .rs-dot {
          position: absolute;
          border-radius: 50%;
          background: #fff;
          animation: rs-twinkle ease-in-out infinite;
        }

        @keyframes rs-twinkle {
          0%, 100% {
            opacity: .15;
            transform: scale(.8);
          }
          50% {
            opacity: .9;
            transform: scale(1.2);
          }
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

        .rs-star-hit {
          cursor: pointer;
          outline: none;
        }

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
          font-size: clamp(28px, 6vw, 40px);
          line-height: 1.2;
          margin: 2px 0 12px;
          color: var(--ink);
        }

        .rs-message {
          font-weight: 300;
          font-size: 17px;
          line-height: 1.7;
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
          transition:
            transform .2s ease,
            box-shadow .3s ease,
            background .3s ease;
        }

        .rs-btn:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 3px;
        }

        .rs-next {
          color: #2a1130;
          font-weight: 500;
          background: linear-gradient(
            135deg,
            var(--gold),
            var(--rose)
          );
          box-shadow: 0 8px 28px rgba(255,143,171,.3);
        }

        .rs-next:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 34px rgba(255,143,171,.45);
        }

        .rs-back {
          background: transparent;
          color: var(--mist);
          border-color: rgba(185,174,203,.35);
          padding: 14px 22px;
        }

        .rs-back:hover {
          color: var(--ink);
          border-color: var(--mist);
        }

        .rs-back:disabled {
          opacity: 0;
          pointer-events: none;
        }

        @media (max-width: 480px) {
          .rs {
            padding: 28px 18px;
          }

          .rs-message {
            font-size: 16px;
            line-height: 1.65;
            min-height: 145px;
          }

          .rs-title {
            font-size: 30px;
          }

          .rs-actions {
            gap: 8px;
          }

          .rs-btn {
            padding: 13px 22px;
            font-size: 15px;
          }
        }

        @media (max-width: 600px) {
          .rs-heart circle[filter] {
            filter: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .rs *,
          .rs::after {
            animation: none !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <section className="rs">

        {/* Twinkling sky */}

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

          {/* Heading */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="rs-hand">
              for {name}
            </div>

            <h1 className="rs-heading">
              I looked up, and every star spelled out a reason.
            </h1>
          </motion.div>

          {/* Heart constellation */}

          <svg
            className="rs-heart"
            viewBox="0 0 200 190"
            role="group"
            aria-label="Heart constellation. Each star is one reason."
          >
            <defs>
              <filter
                id="rs-glow"
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur
                  stdDeviation="4"
                  result="b"
                />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <linearGradient
                id="rs-line"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0" stopColor="#f6d9a0" />
                <stop offset="1" stopColor="#ff8fab" />
              </linearGradient>
            </defs>

            {/* Heart fill */}

            <motion.path
              d={`M ${stars.map((s) => `${s.x} ${s.y}`).join(" L ")} Z`}
              fill="rgba(255,143,171,.16)"
              initial={false}
              animate={{
                opacity: finished ? 1 : 0,
              }}
              transition={{ duration: 1.2 }}
            />

            {/* Connecting lines */}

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
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Closing line */}

            <motion.line
              x1={stars[last].x}
              y1={stars[last].y}
              x2={stars[0].x}
              y2={stars[0].y}
              stroke="url(#rs-line)"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={false}
              animate={{
                pathLength: finished ? 1 : 0,
                opacity: finished ? 0.9 : 0,
              }}
              transition={{
                duration: 0.9,
                delay: finished ? 0.7 : 0,
              }}
            />

            {/* Stars */}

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
                  <circle
                    className="rs-ring"
                    cx={s.x}
                    cy={s.y}
                    r="13"
                    fill="transparent"
                    stroke="transparent"
                  />

                  {active && (
                    <motion.circle
                      cx={s.x}
                      cy={s.y}
                      r="6"
                      fill="none"
                      stroke="#f6d9a0"
                      strokeWidth="1"
                      animate={
                        reduce
                          ? { r: 6, opacity: 0.4 }
                          : { r: [6, 14], opacity: [0.8, 0] }
                      }
                      transition={{
                        duration: 2,
                        repeat: reduce ? 0 : Infinity,
                        ease: "easeOut",
                      }}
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

          {/* Counter */}

          <div className="rs-count">
            reason {current + 1} of {reasons.length}
          </div>

          {/* Current reason */}

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{
                opacity: 0,
                y: 14,
                filter: "blur(6px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -10,
                filter: "blur(6px)",
              }}
              transition={{ duration: 0.45 }}
              aria-live="polite"
            >
              <h2 className="rs-title">
                {reasons[current].title}
              </h2>

              <p className="rs-message">
                {reasons[current].message}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}

          <div className="rs-actions">
            <button
              type="button"
              className="rs-btn rs-back"
              onClick={handleBack}
              disabled={current === 0}
            >
              Back
            </button>

            <button
              type="button"
              className="rs-btn rs-next"
              onClick={handleNext}
            >
              {finished
                ? "Open your birthday wish"
                : "Light the next star"}
            </button>
          </div>

        </div>
      </section>
    </>
  );
}

export default Reasons;
