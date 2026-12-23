import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";

import useTimelineScroll from "../utils/useTimelineScroll";

// A graduate who walks along the Education timeline as the page scrolls, with
// one cap on their head per degree earned so far: one at the Bachelor (bottom),
// all of them at the newest degree (top). They stand on top of the degree
// badges and walk behind them, where a cap is put on or taken off.

const BADGE_TOP = 8; // from the top of a degree to its badge
const BEHIND_BADGE = 58; // this far below a badge's top, the badge covers them

const Cap = ({ color }) => (
  <svg viewBox="0 0 30 15" width="30" height="15" className="block overflow-visible">
    <path d="M8 7v5c0 1.6 3 2.6 7 2.6s7-1 7-2.6V7Z" fill={color} style={{ filter: "brightness(0.7)" }} />
    <path d="M15 0 30 5.5 15 11 0 5.5Z" fill={color} stroke="rgb(255 255 255 / 0.55)" strokeWidth="0.7" strokeLinejoin="round" />
    <path d="M15 5.5 26 7.5v5" fill="none" stroke="#fbbf24" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="26" cy="13" r="1.4" fill="#fbbf24" />
  </svg>
);

const GraduateWalk = ({ degrees, colours }) => {
  const reducedMotion = useReducedMotion();
  const { box, travelled, stops, start, down, moving } = useTimelineScroll(degrees, BADGE_TOP);
  const y = useSpring(travelled, { stiffness: 120, damping: 24 });
  const [walked, setWalked] = useState(0);
  useMotionValueEvent(y, "change", (v) => setWalked(Math.round(v)));

  // Degrees at or below the graduate are earned. Newest first in the list, so
  // the oldest cap goes on first and the newest one is on top.
  const at = reducedMotion ? 0 : walked;
  const earned = stops.map((s, i) => ({ i, on: at <= s - start + BEHIND_BADGE })).filter((d) => d.on || d.i === stops.length - 1);

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute left-6 sm:left-7 w-0" style={{ top: start }}>
      {stops.length > 0 && (
        <motion.div className="absolute bottom-0 left-0" style={{ y: reducedMotion ? 0 : y }}>
          <div className={`graduate absolute bottom-0 -left-[15px] w-[30px] origin-bottom scale-125 ${moving && !reducedMotion ? "is-walking" : ""}`}>
            <div className="flex flex-col items-center">
              <AnimatePresence initial={false}>
                {earned.map(({ i }) => (
                  <motion.div
                    key={i}
                    data-cap
                    className="-mb-[8px] relative"
                    style={{ zIndex: stops.length - i }}
                    initial={{ opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <Cap color={colours[i % colours.length]} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <svg viewBox="0 0 30 40" width="30" height="40" className="mt-[4px] block text-ink" style={{ transform: down ? "none" : "scaleX(-1)" }}>
              <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path className="leg leg-back" d="M15 27v10.5h2.5" opacity="0.65" />
                <path className="leg leg-front" d="M15 27v10.5h2.5" />
              </g>
              <path className="arm arm-back" d="M15 16v9" stroke="#6a35e0" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M11.5 13h7l3 17.5H8.5Z" fill="#7c47f5" />
              <path d="M13 13l2 5 2-5" fill="none" stroke="#fbbf24" strokeWidth="1.3" />
              <path className="arm arm-front" d="M15 16v9" stroke="#a98bff" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="15" cy="7.5" r="5.5" fill="#e8b48f" />
              <circle cx="17.5" cy="7.5" r="0.9" fill="#23242a" />
            </svg>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GraduateWalk;
