import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

import { useLanguage } from "../i18n";
import { ArrowIcon } from "./icons";
import { FeatureIcon } from "./icons/feature";

// The Overview cards on a 3D ring: one faces the visitor, the others wait
// around it. Drag, swipe, use the arrows or pick a stop to visit a card.
// Plain CSS 3D, so the text stays sharp and no extra WebGL scene is needed.

const mod = (n, m) => ((n % m) + m) % m;
// Shortest way round from the front to card `i`: 0 is the front, ±n/2 the back.
const offsetFrom = (i, position, n) => mod(i - position + n / 2, n) - n / 2;

const RingCard = ({ index, count, position, radius, width, active, onVisit, children }) => {
  const card = useRef(null);
  const angle = useTransform(position, (p) => (offsetFrom(index, p, count) / count) * Math.PI * 2);
  const x = useTransform(angle, (a) => Math.sin(a) * radius);
  const y = useTransform(angle, (a) => (Math.cos(a) - 1) * 14);
  const z = useTransform(angle, (a) => (Math.cos(a) - 1) * radius);
  const rotateY = useTransform(angle, (a) => Math.sin(a) * -38);
  const shade = useTransform(angle, (a) => (1 - Math.cos(a)) * 0.32);

  const tilt = (rx, ry) => {
    card.current.style.setProperty("--rx", `${rx}deg`);
    card.current.style.setProperty("--ry", `${ry}deg`);
  };
  const onMove = (e) => {
    if (!active || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    tilt(-((e.clientY - r.top) / r.height - 0.5) * 12, ((e.clientX - r.left) / r.width - 0.5) * 16);
  };

  return (
    <motion.div
      className={`pointer-events-auto [grid-area:1/1] h-full [transform-style:preserve-3d] ${active ? "" : "cursor-pointer"}`}
      style={{ width, x, y, z, rotateY }}
      onClick={active ? undefined : onVisit}
      onPointerMove={onMove}
      onPointerLeave={() => tilt(0, 0)}
    >
      <div ref={card} className={`visit-tilt relative h-full ${active ? "is-front" : ""}`}>
        {children}
        <motion.div className="pointer-events-none absolute inset-0 rounded-3xl bg-primary" style={{ opacity: shade, z: 1 }} />
      </div>
    </motion.div>
  );
};

const OverviewVisit = ({ services, renderCard }) => {
  const { t } = useLanguage();
  const count = services.length;
  const stage = useRef(null);
  const [stageWidth, setStageWidth] = useState(0);
  const [stop, setStop] = useState(0);
  const inView = useInView(stage, { once: true, amount: 0.3 });

  // The ring starts half a turn away and swings round when it scrolls into view.
  const target = useMotionValue(-count / 2);
  const position = useSpring(target, { stiffness: 90, damping: 18 });
  const dragFrom = useRef(0);
  const dragged = useRef(false);

  useEffect(() => {
    const measure = new ResizeObserver(([e]) => setStageWidth(e.contentRect.width));
    measure.observe(stage.current);
    return () => measure.disconnect();
  }, []);

  useEffect(() => {
    if (inView) target.set(0);
  }, [inView, target]);

  const settle = (value) => {
    target.set(value);
    setStop(mod(value, count));
  };
  const visit = (i) => {
    const here = Math.round(target.get());
    settle(here + offsetFrom(i, here, count));
  };
  const step = (by) => settle(Math.round(target.get()) + by);

  const width = Math.min(400, stageWidth * 0.86);
  const radius = width * 0.95;
  const { color } = services[stop];

  const arrow = "w-11 h-11 shrink-0 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={t.about.visit}>
      <motion.div
        ref={stage}
        className="relative -mx-6 px-6 sm:mx-0 sm:px-0 py-10 overflow-x-clip select-none cursor-grab active:cursor-grabbing [touch-action:pan-y]"
        style={{ perspective: 1300 }}
        onPanStart={() => {
          dragFrom.current = target.get();
          dragged.current = true;
        }}
        onPan={(_, { offset }) => target.set(dragFrom.current - offset.x / radius)}
        onPanEnd={(_, { offset, velocity }) => {
          const moved = -(offset.x + velocity.x * 0.15) / radius;
          settle(Math.round(dragFrom.current + Math.max(-1, Math.min(1, moved))));
          // the click that ends a drag must not also pick a card
          setTimeout(() => (dragged.current = false), 0);
        }}
      >
        {/* light on the floor, in the colour of the card in front */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-0 h-24 w-[70%] -translate-x-1/2 rounded-[50%] blur-[50px] opacity-40 transition-colors duration-700"
          style={{ backgroundColor: color }}
        />
        {/* its own plane lies in front of the side cards, so it must not catch their clicks */}
        <div className="pointer-events-none grid justify-items-center items-stretch [transform-style:preserve-3d]">
          {stageWidth > 0 &&
            services.map((s, i) => (
              <RingCard
                key={s.icon}
                index={i}
                count={count}
                position={position}
                radius={radius}
                width={width}
                active={i === stop}
                onVisit={() => !dragged.current && visit(i)}
              >
                {renderCard(s)}
              </RingCard>
            ))}
        </div>
      </motion.div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button type="button" className={arrow} onClick={() => step(-1)} aria-label={t.about.previous}>
          <ArrowIcon width={18} height={18} className="-rotate-[135deg]" aria-hidden="true" />
        </button>
        {services.map((s, i) => (
          <button
            key={s.icon}
            type="button"
            onClick={() => visit(i)}
            aria-label={s.title}
            aria-current={i === stop}
            title={s.title}
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-white transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            style={
              i === stop
                ? { background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, boxShadow: `0 8px 24px -8px ${s.color}` }
                : { background: "rgba(255,255,255,0.05)", color: s.color }
            }
          >
            <FeatureIcon name={s.icon} size={20} />
          </button>
        ))}
        <button type="button" className={arrow} onClick={() => step(1)} aria-label={t.about.next}>
          <ArrowIcon width={18} height={18} className="rotate-45" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-4 text-center text-secondary text-[13px]">{t.about.hint}</p>
    </div>
  );
};

export default OverviewVisit;
