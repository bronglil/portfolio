import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

// A small `amount` so tall sections (experience, skills, the CV viewer) still
// animate in on short phone screens instead of staying hidden.
const StarWrapper = (Component, idName) =>
  function HOC() {
    return (
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        {idName && (
          <span className="hash-span" id={idName}>
            &nbsp;
          </span>
        )}

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
