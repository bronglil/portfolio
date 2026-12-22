import { motion } from "framer-motion";

import { styles } from "../styles";
import { services, stats, profile } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { FeatureIcon } from "./icons/feature";

const About = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
    </motion.div>

    <div className="mt-6 grid lg:grid-cols-5 gap-10">
      <motion.div variants={fadeIn("", "", 0.1, 1)} className="lg:col-span-3 space-y-4">
        {profile.summary.map((p) => (
          <p key={p.slice(0, 20)} className="text-secondary text-[16px] leading-[28px]">
            {p}
          </p>
        ))}
      </motion.div>

      <div className="lg:col-span-2 grid grid-cols-2 gap-4 self-start">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={fadeIn("up", "spring", i * 0.15, 0.6)}
            className={`${styles.card} p-5`}
          >
            <p className="text-[34px] font-black bg-gradient-to-r from-[#915EFF] to-teal-300 bg-clip-text text-transparent">
              {s.value}
            </p>
            <p className="text-secondary text-[13px] leading-[18px] mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>

    <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {services.map((s, i) => (
        <motion.div
          key={s.title}
          variants={fadeIn("right", "spring", i * 0.2, 0.75)}
          className="green-pink-gradient p-[1px] rounded-2xl transition-transform duration-300 hover:-translate-y-1.5"
        >
          <div className="bg-tertiary rounded-2xl p-6 h-full">
            <div className="w-12 h-12 rounded-xl bg-[#915EFF]/15 border border-[#915EFF]/30 text-[#c4b5fd] flex items-center justify-center">
              <FeatureIcon name={s.icon} size={26} />
            </div>
            <h3 className="mt-3 text-white text-[18px] font-bold">{s.title}</h3>
            <p className="mt-2 text-secondary text-[14px] leading-[22px]">{s.text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </>
);

export default SectionWrapper(About, "about");
