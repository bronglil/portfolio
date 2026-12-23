import { useEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";

// Follows the scroll along a vertical timeline. `box` goes on an element placed
// directly in the timeline; `offset` is where each item's stop is, measured from
// the item's top. `travelled` is the distance in pixels from the first stop to
// the middle of the screen, kept between the first and the last stop.
const useTimelineScroll = (items, offset) => {
  const box = useRef(null);
  const travelled = useMotionValue(0);
  const [stops, setStops] = useState([]); // from the top of the timeline
  const [down, setDown] = useState(true);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const timeline = box.current.parentElement;
    let last = 0;
    let still;
    const update = () => {
      const tops = items.current.filter(Boolean).map((el) => el.offsetTop + offset);
      if (!tops.length) return;
      setStops((s) => (s.length === tops.length && s.every((v, i) => v === tops[i]) ? s : tops));
      const middle = window.innerHeight / 2 - timeline.getBoundingClientRect().top - tops[0];
      const next = Math.min(tops[tops.length - 1] - tops[0], Math.max(0, middle));
      if (Math.abs(next - last) > 1) {
        setDown(next > last);
        setMoving(true);
        clearTimeout(still);
        still = setTimeout(() => setMoving(false), 350);
      }
      last = next;
      travelled.set(next);
    };
    update();
    // items change height with the language and the width of the page
    const resize = new ResizeObserver(update);
    resize.observe(timeline);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(still);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items, offset, travelled]);

  const start = stops[0] ?? offset;
  const length = stops.length ? stops[stops.length - 1] - start : 0;
  return { box, travelled, stops, start, length, down, moving };
};

export default useTimelineScroll;
