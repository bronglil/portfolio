import { motion, useReducedMotion } from "framer-motion";
import {
  siPython,
  siPytorch,
  siTensorflow,
  siScikitlearn,
  siQgis,
  siQt,
  siPostgresql,
  siReact,
  siTypescript,
  siNodedotjs,
  siSpringboot,
  siStripe,
  siAmazonwebservices,
  siDocker,
  siMqtt,
  siEspressif,
  siApacheairflow,
} from "simple-icons";

import { styles } from "../styles";
import { useLanguage } from "../i18n";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { FeatureIcon } from "./icons/feature";
import OverviewVisit from "./OverviewVisit";

const LOGOS = {
  python: siPython,
  pytorch: siPytorch,
  tensorflow: siTensorflow,
  scikitlearn: siScikitlearn,
  qgis: siQgis,
  qt: siQt,
  postgresql: siPostgresql,
  react: siReact,
  typescript: siTypescript,
  nodedotjs: siNodedotjs,
  springboot: siSpringboot,
  stripe: siStripe,
  amazonwebservices: siAmazonwebservices,
  docker: siDocker,
  mqtt: siMqtt,
  espressif: siEspressif,
  apacheairflow: siApacheairflow,
};
const LOGO_NAMES = { qgis: "QGIS", amazonwebservices: "AWS", espressif: "ESP32", nodedotjs: "Node.js", apacheairflow: "Airflow", scikitlearn: "scikit-learn" };

// One Overview card: a gradient border in the card's colour, a glowing icon
// badge, a large faint icon in the corner, a light that follows the mouse,
// and the logos of the tools used. On the 3D ring its parts float at different
// depths (the `visit-*` classes, see index.css).
const ServiceCard = ({ title, text, icon, color, logos }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      className="visit-layers group relative h-full rounded-3xl p-[1px]"
      style={{ background: `linear-gradient(140deg, ${color}cc, ${color}22 40%, rgba(255,255,255,0.06) 60%, ${color}66)` }}
    >
      <div
        onMouseMove={onMove}
        className="visit-layers relative h-full rounded-3xl bg-[#0d0b24] p-5 sm:p-6"
        style={{ "--c": color }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          {/* soft colour glow in the corner and a light that follows the mouse */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[70px] opacity-40 transition-opacity duration-500 group-hover:opacity-70" style={{ background: color }} />
          <div className="service-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          {/* big faint icon */}
          <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-[0.07] transition-transform duration-700 group-hover:rotate-[-8deg] group-hover:scale-110" style={{ color }}>
            <FeatureIcon name={icon} size={120} />
          </div>
        </div>

        <div className="visit-layers relative flex flex-col h-full">
          <div
            className="visit-far w-14 h-14 rounded-2xl flex items-center justify-center text-white"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}88)`, boxShadow: `0 10px 30px -8px ${color}` }}
          >
            <FeatureIcon name={icon} size={28} />
          </div>
          <h3 className="visit-mid mt-4 text-white text-[18px] font-bold leading-snug">{title}</h3>
          <p className="visit-near mt-2 mb-5 text-secondary text-[14px] leading-[23px]">{text}</p>

          <div className="visit-mid mt-auto pt-4 border-t border-white/10 flex flex-wrap gap-2">
            {logos.map((slug) => {
              const l = LOGOS[slug];
              if (!l) return null;
              const name = LOGO_NAMES[slug] || l.title;
              return (
                <span
                  key={slug}
                  title={name}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 pl-1 pr-2.5 py-1 text-[12px] text-white-100 transition-colors hover:border-white/30"
                >
                  <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                    <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                      <path d={l.path} fill={`#${l.hex}`} />
                    </svg>
                  </span>
                  {name}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const { t, content: { services, profile } } = useLanguage();
  const reducedMotion = useReducedMotion();
  return (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>{t.about.sub}</p>
      <h2 className={styles.sectionHeadText}>{t.about.head}</h2>
    </motion.div>

    <motion.div variants={fadeIn("", "", 0.1, 1)} className="mt-6 max-w-3xl space-y-4">
      {profile.summary.map((p) => (
        <p key={p.slice(0, 20)} className="text-secondary text-[16px] leading-[28px]">
          {p}
        </p>
      ))}
    </motion.div>

    <motion.div variants={fadeIn("up", "spring", 0.2, 0.9)} className="mt-6">
      {reducedMotion ? (
        <div className="mt-8 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {services.map((s) => (
            <ServiceCard key={s.icon} {...s} />
          ))}
        </div>
      ) : (
        <OverviewVisit services={services} renderCard={(s) => <ServiceCard {...s} />} />
      )}
    </motion.div>
  </>
  );
};

export default SectionWrapper(About, "about");
