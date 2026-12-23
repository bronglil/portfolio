import { useEffect } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";

import useTimelineScroll from "../utils/useTimelineScroll";

// The line of the Experience timeline, with an aeroplane that flies along it
// from logo to logo as the page scrolls. It keeps level with the middle of the
// screen, turns round when the visitor scrolls back up, and passes behind the
// logos (the cards come later in the page, so they are drawn on top).

const LOGO_CENTRE = 28; // from the top of a card to the middle of its logo

const FlightPath = ({ cards }) => {
  const reducedMotion = useReducedMotion();
  const { box, travelled, start, length, down } = useTimelineScroll(cards, LOGO_CENTRE);
  const flown = useSpring(travelled, { stiffness: 120, damping: 24 });
  const trail = useTransform(flown, (v) => (length ? Math.min(1, Math.max(0, v / length)) : 0));
  const rotate = useSpring(180, { stiffness: 160, damping: 20 }); // the icon points up: 180 is down

  useEffect(() => {
    rotate.set(down ? 180 : 0);
  }, [down, rotate]);

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute left-0 w-12" style={{ top: start, height: length }}>
      <div className="absolute left-[23px] inset-y-0 border-l-2 border-dashed border-ink/20" />
      <motion.div
        className="absolute left-[23px] inset-y-0 w-[2px] origin-top bg-gradient-to-b from-[#915EFF] to-teal-400"
        style={{ scaleY: reducedMotion ? 1 : trail }}
      />
      {!reducedMotion && (
        <motion.div className="absolute left-[7px] -top-[17px] w-[34px] h-[34px] text-ink drop-shadow-[0_0_10px_rgba(145,94,255,0.8)]" style={{ y: flown, rotate }}>
          <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" transform="translate(.5 0)" />
          </svg>
        </motion.div>
      )}
    </div>
  );
};

export default FlightPath;
