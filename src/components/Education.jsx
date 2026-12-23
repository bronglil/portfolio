import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { useLanguage } from "../i18n";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { FeatureIcon } from "./icons/feature";
import GraduateWalk from "./GraduateWalk";

// Colours per degree, first degree first: sky, teal, violet.
const DEGREE_COLOURS = ["#38bdf8", "#14b8a6", "#a855f7"];

// Fills one bar per degree once the graduate on the timeline has reached it.
const KnowledgeMeter = ({ label, level, total, color, on }) => (
  <span className="sm:ml-auto inline-flex items-center gap-1.5 text-[12px] text-secondary" title={`${label} ${level}/${total}`}>
    {label}
    <span className="inline-flex items-end gap-[3px]" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          data-bar={on && i < level ? "on" : "off"}
          className="w-[5px] rounded-full bg-ink/20 transition-colors duration-500"
          style={{ height: 7 + i * 4, transitionDelay: `${i * 120}ms`, ...(on && i < level ? { backgroundColor: color } : {}) }}
        />
      ))}
    </span>
  </span>
);

const Chip = ({ children, color }) => (
  <span
    className="rounded-full border px-2.5 py-1 text-[12px] text-white-100"
    style={{ borderColor: `${color}55`, background: `${color}14` }}
  >
    {children}
  </span>
);

const DegreeCard = ({ e, index, total, on, meter, setRef }) => {
  const color = DEGREE_COLOURS[index % DEGREE_COLOURS.length];
  return (
    <motion.li ref={setRef} variants={fadeIn("up", "spring", index * 0.15, 0.7)} className="relative pl-16 sm:pl-20">
      {/* timeline node: graduation cap */}
      <div
        className="absolute left-0 top-2 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}88)`, boxShadow: `0 10px 30px -8px ${color}` }}
      >
        <FeatureIcon name="grad" size={26} />
      </div>

      <div
        className="group rounded-3xl p-[1px] transition-transform duration-500 hover:-translate-y-1"
        style={{ background: `linear-gradient(140deg, ${color}aa, rgba(255,255,255,0.06) 45%, ${color}44)` }}
      >
        <div className="relative overflow-hidden rounded-3xl bg-surface p-5 sm:p-6">
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-[70px] opacity-30 transition-opacity duration-500 group-hover:opacity-55" style={{ background: color }} />
          <div className="pointer-events-none absolute -bottom-6 -right-4 opacity-[0.06]" style={{ color }}>
            <FeatureIcon name="grad" size={130} />
          </div>

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.15em]" style={{ color: `color-mix(in srgb, ${color} 45%, rgb(var(--ink)))`, background: `${color}1f` }}>
                {e.level}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-secondary">
                <FeatureIcon name="calendar" size={14} /> {e.date}
              </span>
              <KnowledgeMeter label={meter} level={index + 1} total={total} color={color} on={on} />
            </div>
            <h3 className="mt-3 text-ink text-[18px] sm:text-[20px] font-bold leading-snug">
              {e.degree.replace(/^(M[12]|Bachelor of Science) – /, (m, k) => (k.startsWith("Bachelor") ? "BSc " : ""))}
            </h3>
            <p className="mt-1.5 flex items-start gap-2 text-secondary text-[14px]">
              <span className="mt-0.5 shrink-0" style={{ color }}>
                <FeatureIcon name="school" size={16} />
              </span>
              <span>
                {e.school.split(",")[0]}
                <span className="text-secondary"> · {e.flag} {e.place}</span>
              </span>
            </p>
            {e.courses && (
              <div className="mt-4 flex flex-wrap gap-2">
                {e.courses.split(", ").map((c) => (
                  <Chip key={c} color={color}>
                    {c}
                  </Chip>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
};

const SideCard = ({ title, icon, color, children, delay }) => (
  <motion.div
    variants={fadeIn("up", "spring", delay, 0.7)}
    className="rounded-3xl p-[1px]"
    style={{ background: `linear-gradient(140deg, ${color}aa, rgba(255,255,255,0.06) 50%, ${color}44)` }}
  >
    <div className="relative overflow-hidden rounded-3xl bg-surface p-5">
      <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[60px] opacity-25" style={{ background: color }} />
      <div className="relative flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}>
          <FeatureIcon name={icon} size={20} />
        </div>
        <h3 className="text-ink font-bold text-[17px]">{title}</h3>
      </div>
      <div className="relative mt-4">{children}</div>
    </div>
  </motion.div>
);

const Education = () => {
  const { t, content: { education, languages, award, hobbies } } = useLanguage();
  const degrees = useRef([]);
  const [level, setLevel] = useState(1);
  // Told as a journey, so from the first degree to the latest.
  const journey = useMemo(() => [...education].reverse(), [education]);
  return (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>{t.education.sub}</p>
      <h2 className={styles.sectionHeadText}>{t.education.head}</h2>
    </motion.div>

    <div className="mt-20 grid lg:grid-cols-5 gap-10">
      {/* Degrees timeline */}
      <ol className="relative lg:col-span-3 flex flex-col gap-8">
        <div className="absolute left-6 sm:left-7 top-4 bottom-4 w-[2px] bg-gradient-to-b from-sky-400 via-teal-400 to-[#a855f7]" />
        <GraduateWalk degrees={degrees} colours={DEGREE_COLOURS} onLevel={setLevel} />
        {journey.map((e, i) => (
          <DegreeCard key={e.level} e={e} index={i} total={journey.length} on={i < level} meter={t.education.knowledge} setRef={(el) => (degrees.current[i] = el)} />
        ))}
      </ol>

      {/* Award, languages, hobbies */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <motion.div
          variants={fadeIn("up", "spring", 0.1, 0.7)}
          className="rounded-3xl p-[1px]"
          style={{ background: "linear-gradient(140deg, #f59e0bcc, rgba(255,255,255,0.06) 50%, #fbbf2466)" }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-surface">
            <div className="relative">
              <img src={award.image} alt={t.education.awardAlt} loading="lazy" className="w-full aspect-[16/10] object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface to-transparent" />
            </div>
            <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400 text-[#1a1203] text-[12px] font-bold px-3 py-1 shadow-lg shadow-amber-500/40">
              <FeatureIcon name="trophy" size={14} /> {t.education.first}
            </div>
            <div className="relative px-5 pb-5 pt-2">
              <p className="text-[12px] uppercase tracking-[0.2em] text-amber-300 font-semibold">{t.education.award} · {award.date}</p>
              <h3 className="mt-1 text-ink font-bold text-[20px]">{award.title}</h3>
              <p className="text-secondary text-[14px]">{award.place}</p>
              <p className="mt-2 text-white-100 text-[14px]">{award.text}</p>
            </div>
          </div>
        </motion.div>

        <SideCard title={t.education.languages} icon="language" color="#38bdf8" delay={0.2}>
          <div className="space-y-4">
            {languages.map((l) => (
              <div key={l.id}>
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-ink font-semibold">
                    <span className="mr-1.5">{l.flag}</span>
                    {l.name}
                  </span>
                  <span className="text-secondary text-[12px]">{l.level}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-ink/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-[#a855f7]"
                  />
                </div>
              </div>
            ))}
          </div>
        </SideCard>

        <SideCard title={t.education.interests} icon="mountain" color="#22c55e" delay={0.3}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(112px,1fr))] gap-3">
            {hobbies.map((h) => (
              <div key={h.icon} className="rounded-2xl border border-ink/10 bg-ink/[0.04] px-2 py-3 text-center transition-colors hover:border-emerald-400/50">
                <div className="mx-auto w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center">
                  <FeatureIcon name={h.icon} size={20} />
                </div>
                <p className="mt-2 text-[12px] text-white-100 leading-tight">{h.name}</p>
              </div>
            ))}
          </div>
        </SideCard>
      </div>
    </div>
  </>
  );
};

export default SectionWrapper(Education, "education");
