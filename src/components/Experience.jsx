import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import WhenVisible from "./canvas/WhenVisible";
import { useLanguage } from "../i18n";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { flagUrl } from "../utils/flags";
import { ArrowIcon } from "./icons";

const JourneyGlobe = lazy(() => import("./canvas/JourneyGlobe"));

const Flag = ({ location }) => (
  <img src={flagUrl(location.countryId)} alt="" className="inline-block w-[21px] h-[14px] rounded-[2px] ring-1 ring-white/20" />
);

const CompanyBadge = ({ experience, size = "w-12 h-12" }) => (
  <div
    className={`${size} shrink-0 rounded-full flex items-center justify-center ring-2 ring-white/10`}
    style={{ background: experience.iconBg }}
  >
    {experience.icon ? (
      <img src={experience.icon} alt="" className="object-contain" style={{ width: experience.iconScale || "62%", height: experience.iconScale || "62%" }} />
    ) : (
      <span className="text-white font-bold text-[14px]">{experience.initials}</span>
    )}
  </div>
);

const ExperienceCard = ({ experience, index, active, setRef }) => (
  <motion.article
    ref={setRef}
    data-index={index}
    variants={fadeIn("up", "spring", 0.1, 0.6)}
    className="relative pl-14 sm:pl-16"
  >
    <div className="absolute left-0 top-1">
      <CompanyBadge experience={experience} />
    </div>
    <div
      className={`${styles.card} bg-tertiary/90 lg:bg-tertiary/85 backdrop-blur-[2px] p-6 transition-all duration-500 ${
        active ? "border-[#915EFF]/60 shadow-[0_0_40px_-10px_rgba(145,94,255,0.55)]" : "opacity-80"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-[13px] text-teal-300 font-medium">
          <Flag location={experience.location} />
          {experience.location.city}, {experience.location.country}
        </p>
        <p className="text-[13px] text-secondary">{experience.date}</p>
      </div>
      <h3 className="mt-2 text-white text-[20px] sm:text-[22px] font-bold leading-snug break-words hyphens-auto">
        {experience.title}
      </h3>
      <p className="text-secondary text-[15px] font-semibold">
        <a
          href={experience.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-white underline decoration-[#915EFF]/60 underline-offset-4 hover:decoration-[#915EFF] transition-colors"
        >
          {experience.company_name}
          <ArrowIcon width={14} height={14} aria-hidden="true" />
        </a>{" "}
        · <span className="font-normal">{experience.place}</span>
      </p>
      {experience.earlier && <p className="mt-1 text-secondary text-[13px]">{experience.earlier}</p>}
      <ul className="mt-4 space-y-2">
        {experience.points.map(([lead, text]) => (
          <li key={lead} className="text-white-100/90 text-[14px] leading-[22px] pl-4 relative">
            <span className="absolute left-0 top-[9px] w-1.5 h-1.5 rounded-full bg-[#915EFF]" />
            <span className="font-semibold text-white">{lead}</span> – {text}
          </li>
        ))}
      </ul>
    </div>
  </motion.article>
);

const Experience = () => {
  const { t, content: { experiences } } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const cards = useRef([]);
  // Kept stable so the globe is only repainted when the language changes.
  const stops = useMemo(() => experiences.map((e) => e.location), [experiences]);
  const active = experiences[activeIndex];

  // The card crossing the middle of the screen decides where the globe turns.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveIndex(Number(e.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    cards.current.forEach((c) => c && observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t.work.sub}</p>
        <h2 className={styles.sectionHeadText}>{t.work.head}</h2>
      </motion.div>

      <div className="mt-12 flex flex-col lg:flex-row-reverse gap-8 lg:gap-12 overflow-clip">
        {/* Globe: pinned while the timeline scrolls past it. On phones it sits
            behind the cards as a background (negative margin = no layout space). */}
        <div className="lg:w-[44%] sticky top-28 lg:top-24 z-0 self-start w-full h-[60vh] -mb-[60vh] lg:mb-0 lg:h-[480px] pointer-events-none lg:pointer-events-auto opacity-40 lg:opacity-100">
          <div className="relative w-full h-full">
            <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[#915EFF]/20 blur-[60px]" />
            <WhenVisible>
              {(visible) => (
                <Suspense fallback={null}>
                  <JourneyGlobe stops={stops} activeIndex={activeIndex} visible={visible} />
                </Suspense>
              )}
            </WhenVisible>
            <div className="pointer-events-none absolute bottom-4 inset-x-0 hidden lg:flex justify-center">
              <div className="flex items-center gap-2 rounded-full bg-tertiary/90 border border-white/10 px-4 py-1.5 text-[13px] text-white">
                <Flag location={active.location} />
                <span className="font-semibold">{active.location.country}</span>
                <span className="text-secondary">· {active.company_name.split(" (")[0]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative z-10 flex-1 flex flex-col gap-10">
          <div className="absolute left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#915EFF] via-teal-400/60 to-transparent" />
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company_name}
              experience={experience}
              index={index}
              active={index === activeIndex}
              setRef={(el) => (cards.current[index] = el)}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
