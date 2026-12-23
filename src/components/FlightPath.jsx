import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

// The line of the Experience timeline, with an aeroplane that flies along it
// from logo to logo as the page scrolls. It keeps level with the middle of the
// screen, turns round when the visitor scrolls back up, and passes behind the
// logos (the cards come later in the page, so they are drawn on top).

const LOGO_CENTRE = 28; // from the top of a card to the middle of its logo

const FlightPath = ({ cards }) => {
  const box = useRef(null);
  const reducedMotion = useReducedMotion();
  const [route, setRoute] = useState({ start: LOGO_CENTRE, length: 0 });
  const target = useMotionValue(0); // pixels flown from the first logo
  const flown = useSpring(target, { stiffness: 120, damping: 24 });
  const heading = useMotionValue(180); // the icon points up: 180 is down
  const rotate = useSpring(heading, { stiffness: 160, damping: 20 });
  const trail = useTransform(flown, (v) => (route.length ? Math.min(1, Math.max(0, v / route.length)) : 0));

  useEffect(() => {
    const timeline = box.current.parentElement;
    let last = 0;
    const update = () => {
      const stops = cards.current.filter(Boolean).map((c) => c.offsetTop + LOGO_CENTRE);
      if (!stops.length) return;
      const start = stops[0];
      const length = stops[stops.length - 1] - start;
      setRoute((r) => (r.start === start && r.length === length ? r : { start, length }));
      const middle = window.innerHeight / 2 - timeline.getBoundingClientRect().top - start;
      const next = Math.min(length, Math.max(0, middle));
      if (Math.abs(next - last) > 1) heading.set(next > last ? 180 : 0);
      last = next;
      target.set(next);
    };
    update();
    // the cards change height with the language and the width of the page
    const resize = new ResizeObserver(update);
    resize.observe(timeline);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [cards, heading, target]);

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute left-0 w-12" style={{ top: route.start, height: route.length }}>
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
