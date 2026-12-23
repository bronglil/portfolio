import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";

import useTimelineScroll from "../utils/useTimelineScroll";

// A graduate who walks down the Education timeline as the page scrolls and
// grows with every degree: on reaching a badge a new cap drops on, the gown
// takes that degree's colour, and they get a little taller. The second degree
// adds a gold stole, the last one a glow with stars.

const BADGE_TOP = 8; // from the top of a degree to its badge, where they stand
const REACHED = 24; // a degree counts from this close to its badge

const Cap = ({ color }) => (
  <svg viewBox="0 0 30 15" width="30" height="15" className="block overflow-visible">
    <path d="M8 7v5c0 1.6 3 2.6 7 2.6s7-1 7-2.6V7Z" fill={color} style={{ filter: "brightness(0.7)" }} />
    <path d="M15 0 30 5.5 15 11 0 5.5Z" fill={color} stroke="rgb(255 255 255 / 0.55)" strokeWidth="0.7" strokeLinejoin="round" />
    <path d="M15 5.5 26 7.5v5" fill="none" stroke="#fbbf24" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="26" cy="13" r="1.4" fill="#fbbf24" />
  </svg>
);

const STAR = "M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z";

// `colours`: one per degree, first degree first. `onLevel` gets the number of
// degrees reached so far.
const GraduateWalk = ({ degrees, colours, onLevel }) => {
  const reducedMotion = useReducedMotion();
  const { box, travelled, stops, start, length, down, moving } = useTimelineScroll(degrees, BADGE_TOP);
  const y = useSpring(travelled, { stiffness: 120, damping: 24 });
  const [walked, setWalked] = useState(0);
  useMotionValueEvent(y, "change", (v) => setWalked(Math.round(v)));

  const count = colours.length;
  const reached = stops.filter((s) => walked >= s - start - REACHED).length;
  const level = reducedMotion ? count : Math.max(1, reached);
  useEffect(() => onLevel(level), [level, onLevel]);

  const gown = colours[level - 1];
  const top = level === count;

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute left-6 sm:left-7 w-0" style={{ top: start }}>
      {stops.length > 0 && (
        <motion.div className="absolute bottom-0 left-0" style={{ y: reducedMotion ? length : y }}>
          <div
            data-level={level}
            className={`graduate absolute bottom-0 -left-[15px] w-[30px] origin-bottom transition-[transform,filter] duration-500 ${moving && !reducedMotion ? "is-walking" : ""}`}
            style={{ transform: `scale(${1.05 + level * 0.12})`, filter: level > 1 ? `drop-shadow(0 0 ${level * 3}px ${gown})` : "none" }}
          >
            <div className="flex flex-col items-center">
              {/* newest on top; caps not earned yet wait unseen above the head */}
              {colours
                .map((color, i) => (
                  <motion.div
                    key={i}
                    data-cap={i < level ? "on" : "off"}
                    className="-mb-[8px] relative"
                    style={{ zIndex: i + 1 }}
                    initial={false}
                    animate={i < level ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: -34, rotate: -25 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, opacity: { duration: 0.25 } }}
                  >
                    <Cap color={color} />
                  </motion.div>
                ))
                .reverse()}
            </div>
            <svg viewBox="0 0 30 40" width="30" height="40" className="mt-[4px] block text-ink overflow-visible" style={{ transform: down ? "none" : "scaleX(-1)" }}>
              <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path className="leg leg-back" d="M15 27v10.5h2.5" opacity="0.65" />
                <path className="leg leg-front" d="M15 27v10.5h2.5" />
              </g>
              <g className="gown" style={{ color: gown }}>
                <path className="arm arm-back" d="M15 16v9" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" style={{ filter: "brightness(0.6)" }} />
                <path d="M11.5 13h7l3 17.5H8.5Z" fill="currentColor" />
                <path className="arm arm-front" d="M15 16v9" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" style={{ filter: "brightness(0.75)" }} />
              </g>
              <path className="transition-opacity duration-500" d="M12.5 13l1 12M17.5 13l-1 12" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" opacity={level > 1 ? 1 : 0} />
              <circle cx="15" cy="7.5" r="5.5" fill="#e8b48f" />
              <circle cx="17.5" cy="7.5" r="0.9" fill="#23242a" />
              <g className="transition-opacity duration-700" fill="#fbbf24" opacity={top ? 1 : 0}>
                <g transform="translate(-1 12)"><path className="twinkle" d={STAR} /></g>
                <g transform="translate(31 4)"><path className="twinkle [animation-delay:-0.6s]" d={STAR} /></g>
                <g transform="translate(29 23) scale(.7)"><path className="twinkle [animation-delay:-1.1s]" d={STAR} /></g>
              </g>
            </svg>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GraduateWalk;
