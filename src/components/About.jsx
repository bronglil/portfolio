import { motion } from "framer-motion";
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
// and the logos of the tools used.
const ServiceCard = ({ index, title, text, icon, color, logos }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.15, 0.75)}
      className="group relative rounded-3xl p-[1px] transition-transform duration-500 hover:-translate-y-2"
      style={{ background: `linear-gradient(140deg, ${color}cc, ${color}22 40%, rgba(255,255,255,0.06) 60%, ${color}66)` }}
    >
      <div
        onMouseMove={onMove}
        className="service-card relative h-full overflow-hidden rounded-3xl bg-[#0d0b24] p-5 sm:p-6"
        style={{ "--c": color }}
      >
        {/* soft colour glow in the corner and a light that follows the mouse */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[70px] opacity-40 transition-opacity duration-500 group-hover:opacity-70" style={{ background: color }} />
        <div className="service-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {/* big faint icon */}
        <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-[0.07] transition-transform duration-700 group-hover:rotate-[-8deg] group-hover:scale-110" style={{ color }}>
          <FeatureIcon name={icon} size={120} />
        </div>

        <div className="relative flex flex-col h-full">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}88)`, boxShadow: `0 10px 30px -8px ${color}` }}
          >
            <FeatureIcon name={icon} size={28} />
          </div>
          <h3 className="mt-4 text-white text-[18px] font-bold leading-snug xl:min-h-[50px]">{title}</h3>
          <p className="mt-2 text-secondary text-[14px] leading-[23px] xl:min-h-[92px]">{text}</p>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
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
    </motion.div>
  );
};

const About = () => {
  const { t, content: { services, profile } } = useLanguage();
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

    <div className="mt-14 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {services.map((s, i) => (
        <ServiceCard key={s.icon} index={i} {...s} />
      ))}
    </div>
  </>
  );
};

export default SectionWrapper(About, "about");
