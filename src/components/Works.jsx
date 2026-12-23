import { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { useLanguage } from "../i18n";
import { fadeIn, textVariant } from "../utils/motion";
import { ArrowIcon } from "./icons";
import { FeatureIcon } from "./icons/feature";

// Tailwind can't see class names built at runtime, so tints are plain colours.
const TINTS = {
  emerald: "#10b981",
  sky: "#0ea5e9",
  amber: "#f59e0b",
  violet: "#8b5cf6",
  rose: "#f43f5e",
  cyan: "#06b6d4",
};

const ProjectCard = ({ index, name, context, description, tags, image, icon, accent, link, openLabel }) => (
  <motion.article
    layout
    initial="hidden"
    animate="show"
    variants={fadeIn("up", "spring", (index % 3) * 0.08, 0.5)}
    className={`${styles.card} overflow-hidden flex flex-col group transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#915EFF]/50`}
  >
    <div className="relative h-[170px] overflow-hidden">
      {image ? (
        <img src={image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center project-grid"
          style={{
            "--tint": TINTS[accent],
            background: `radial-gradient(circle at 30% 20%, ${TINTS[accent]}55, transparent 60%), linear-gradient(135deg, ${TINTS[accent]}22, rgb(var(--surface)) 75%)`,
          }}
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center border backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
            style={{ color: TINTS[accent], borderColor: `${TINTS[accent]}66`, background: `${TINTS[accent]}1a` }}
          >
            <FeatureIcon name={icon} size={42} />
          </div>
        </div>
      )}
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          aria-label={`${openLabel} ${name}`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
        >
          <ArrowIcon />
        </a>
      )}
    </div>
    <div className="p-5 flex flex-col flex-1">
      <p className="text-[12px] uppercase tracking-[0.15em] text-teal-300">{context}</p>
      <h3 className="mt-1 text-ink font-bold text-[19px] leading-snug">{name}</h3>
      <p className="mt-2 text-secondary text-[14px] leading-[22px] flex-1">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className={styles.chip}>
            {t}
          </span>
        ))}
      </div>
    </div>
  </motion.article>
);

const FILTERS = ["all", "work", "research"];

const Works = () => {
  const { t, content: { projects } } = useLanguage();
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);
  return (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>{t.projects.sub}</p>
      <h2 className={styles.sectionHeadText}>{t.projects.head}</h2>
    </motion.div>

    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-3 text-secondary text-[16px] max-w-3xl leading-[28px]">
      {t.projects.intro}
    </motion.p>

    <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={t.projects.filter}>
      {FILTERS.map((id) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={filter === id}
          onClick={() => setFilter(id)}
          className={`rounded-full px-4 py-1.5 text-[14px] font-medium border transition-colors ${
            filter === id
              ? "bg-[#7c47f5] border-[#7c47f5] text-white"
              : "border-ink/20 text-secondary hover:text-ink hover:border-ink/40"
          }`}
        >
          {t.projects.filters[id]}
          <span className="ml-1.5 opacity-70">
            {id === "all" ? projects.length : projects.filter((p) => p.kind === id).length}
          </span>
        </button>
      ))}
    </div>

    <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {shown.map((project, index) => (
        <ProjectCard key={project.id} index={index} openLabel={t.projects.openProject} {...project} />
      ))}
    </div>
  </>
  );
};

export default SectionWrapper(Works, "projects");
