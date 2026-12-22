import { motion } from "framer-motion";

import { styles } from "../styles";
import { education, languages, award, hobbies } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Education = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Studies & recognition</p>
      <h2 className={styles.sectionHeadText}>Education.</h2>
    </motion.div>

    <div className="mt-10 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 flex flex-col gap-4">
        {education.map((e, i) => (
          <motion.div
            key={e.degree}
            variants={fadeIn("up", "spring", i * 0.15, 0.6)}
            className={`${styles.card} p-5 flex flex-col sm:flex-row justify-between gap-2`}
          >
            <div>
              <h3 className="text-white font-bold text-[17px]">{e.degree}</h3>
              <p className="text-secondary text-[14px]">{e.school}</p>
              {e.courses && (
                <p className="mt-2 text-white-100/80 text-[13px] leading-[20px]">
                  <span className="text-white font-semibold">Courses:</span> {e.courses}
                </p>
              )}
            </div>
            <p className="text-teal-300 text-[13px] whitespace-nowrap sm:self-start">{e.date}</p>
          </motion.div>
        ))}

        <motion.div variants={fadeIn("up", "spring", 0.45, 0.6)} className={`${styles.card} p-5`}>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-white font-bold text-[17px]">Languages</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {languages.map((l) => (
                  <span key={l.name} className={styles.chip}>
                    <span className="font-semibold text-white">{l.name}</span> · {l.level}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-[17px]">Outside work</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {hobbies.map((h) => (
                  <span key={h} className={styles.chip}>{h}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        variants={fadeIn("left", "spring", 0.2, 0.7)}
        className="rounded-2xl p-[1px] green-pink-gradient"
      >
        <div className="h-full rounded-2xl bg-tertiary p-5 flex flex-col">
          <p className="text-[13px] uppercase tracking-[0.2em] text-teal-300 font-semibold">Award · {award.date}</p>
          <h3 className="mt-1 text-white font-bold text-[20px]">{award.title}</h3>
          <p className="text-secondary text-[14px]">{award.place}</p>
          <img
            src={award.image}
            alt="GB Tech Hackathon winners"
            loading="lazy"
            className="mt-4 w-full aspect-square object-cover rounded-xl"
          />
          <p className="mt-3 text-white-100 text-[14px]">{award.text}</p>
        </div>
      </motion.div>
    </div>
  </>
);

export default SectionWrapper(Education, "education");
