import { lazy, Suspense, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  siPython,
  siPytorch,
  siTensorflow,
  siScikitlearn,
  siKeras,
  siNumpy,
  siSemanticweb,
  siNeo4j,
  siQgis,
  siQt,
  siPostgresql,
  siJavascript,
  siTypescript,
  siReact,
  siVuedotjs,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siSpringboot,
  siStripe,
  siPandas,
  siApacheairflow,
  siMysql,
  siOpenjdk,
  siAmazonwebservices,
  siDocker,
  siLinux,
  siGit,
  siGithub,
  siGitlab,
  siCplusplus,
  siArduino,
  siEspressif,
  siMicropython,
  siMqtt,
  siKotlin,
  siAndroidstudio,
  siJira,
  siAtlassian,
  siApachemaven,
} from "simple-icons";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { skills } from "../constants";
import { useLanguage } from "../i18n";
import { fadeIn, textVariant } from "../utils/motion";

const SkillLayer = lazy(() => import("./canvas/SkillLayer"));

// Simple Icons (CC0). Named imports keep the bundle small: add a logo here
// when you add its slug to a group in constants/index.js.
const ICONS = {
  python: siPython,
  pytorch: siPytorch,
  tensorflow: siTensorflow,
  scikitlearn: siScikitlearn,
  keras: siKeras,
  numpy: siNumpy,
  semanticweb: siSemanticweb,
  neo4j: siNeo4j,
  qgis: siQgis,
  qt: siQt,
  postgresql: siPostgresql,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  vuedotjs: siVuedotjs,
  tailwindcss: siTailwindcss,
  nodedotjs: siNodedotjs,
  express: siExpress,
  springboot: siSpringboot,
  stripe: siStripe,
  pandas: siPandas,
  apacheairflow: siApacheairflow,
  mysql: siMysql,
  openjdk: siOpenjdk,
  amazonwebservices: siAmazonwebservices,
  docker: siDocker,
  linux: siLinux,
  git: siGit,
  github: siGithub,
  gitlab: siGitlab,
  cplusplus: siCplusplus,
  arduino: siArduino,
  espressif: siEspressif,
  micropython: siMicropython,
  mqtt: siMqtt,
  kotlin: siKotlin,
  androidstudio: siAndroidstudio,
  jira: siJira,
  atlassian: siAtlassian,
  apachemaven: siApachemaven,
};

const LABELS = {
  qgis: "QGIS",
  qt: "Qt",
  amazonwebservices: "AWS",
  espressif: "ESP32",
  semanticweb: "Semantic Web",
  nodedotjs: "Node.js",
  vuedotjs: "Vue",
  tailwindcss: "Tailwind",
  apacheairflow: "Airflow",
  apachemaven: "Maven",
  scikitlearn: "scikit-learn",
  openjdk: "Java",
  cplusplus: "C++",
  androidstudio: "Android Studio",
  springboot: "Spring Boot",
  micropython: "MicroPython",
};

const label = (slug) => LABELS[slug] || ICONS[slug]?.title || slug;

// Skills without a brand logo get a short tag on their ball, in the group colour.
const GROUP_COLOURS = {
  "AI & ML": "7c3aed",
  "Semantic Web": "d97706",
  "GIS Development": "15803d",
  "Web Development": "2563eb",
  "Data Engineering": "0f766e",
  "Cloud & DevOps": "ea580c",
  "Embedded & Mobile": "e11d48",
  "Methods & Tools": "475569",
};
const TAGS = {
  "Machine Learning": "ML",
  "Deep Learning": "DL",
  "Neural Networks": "NN",
  "YOLO": "YOLO",
  "Object Detection": "OD",
  "Digital Image Processing": "DIP",
  "NLP": "NLP",
  "LLMs": "LLM",
  "SLMs": "SLM",
  "Neural Collaborative Filtering": "NCF",
  "Q-Learning": "Q",
  "Multi-Agent Systems (JaCaMo)": "MAS",
  "Repast Simphony": "RS",
  "Statistics": "σ",
  "Matplotlib": "plt",
  "RDF": "RDF",
  "SPARQL": "SPARQL",
  "OWL": "OWL",
  "Ontologies": "ONT",
  "Knowledge Graphs": "KG",
  "Linked Data": "LD",
  "SHACL": "SHACL",
  "Triplestores": "TS",
  "schema.org": "{ }",
  "QGIS Plugins": "QGIS+",
  "PyQt": "PyQt",
  "PostGIS": "GIS",
  "D-TRO": "D-TRO",
  "React Query": "RQ",
  "Context API": "CTX",
  "REST APIs": "REST",
  "INVERS (vehicle telematics)": "INV",
  "SQL": "SQL",
  "Power BI": "BI",
  "EC2": "EC2",
  "S3": "S3",
  "SQS": "SQS",
  "SNS": "SNS",
  "Lambda": "λ",
  "AWS SDK": "SDK",
  "CI/CD": "CI/CD",
  "CircuitPython": "CPy",
  "CoAP": "CoAP",
  "Agile": "AGILE",
  "Scrum": "SCRUM",
  "Code Review": "CR",
};
const tagFor = (name) =>
  TAGS[name] ||
  name
    .replace(/\(.*?\)/g, "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .join("")
    .slice(0, 4);
const itemKey = (name) => `item:${name}`;
// Logos plus a tagged ball per remaining skill, with the tags in the current language.
const buildIcons = (content) => {
  const icons = { ...ICONS };
  skills.forEach((g) =>
    g.items.forEach((name) => {
      icons[itemKey(name)] = {
        title: content.skillItem(name),
        tag: content.skillTag(name) || tagFor(name),
        hex: GROUP_COLOURS[g.group] || "915EFF",
      };
    })
  );
  return icons;
};

const Tech = () => {
  const { t, content } = useLanguage();
  const icons = useMemo(() => buildIcons(content), [content]);
  const grid = useRef(null);
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t.skills.sub}</p>
        <h2 className={styles.sectionHeadText}>{t.skills.head}</h2>
      </motion.div>

      <div ref={grid} className="mt-10 grid md:grid-cols-2 gap-5">
        {skills.map((g, i) => (
          <motion.div
            key={g.group}
            variants={fadeIn("up", "spring", (i % 2) * 0.12, 0.6)}
            className={`${styles.card} p-5 sm:p-6 ${i === 0 || i === 3 ? "md:col-span-2" : ""}`}
          >
            <h3 className="text-white font-bold text-[17px]">{content.skillGroup(g.group)}</h3>

            {/* Placeholders: the 3D layer draws a ball on each (logo or tag) */}
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
              {[
                ...g.logos.filter((slug) => ICONS[slug]).map((slug) => ({ key: slug, name: content.skillItem(label(slug)) })),
                ...g.items.map((name) => ({ key: itemKey(name), name: content.skillItem(name) })),
              ].map(({ key, name }) => (
                <li key={key} className="w-[68px] sm:w-[76px] flex flex-col items-center">
                  <div data-skill-anchor={key} className="w-14 h-14 sm:w-16 sm:h-16 rounded-full" title={name} />
                  <span className="mt-1.5 text-[11px] sm:text-[12px] text-secondary text-center leading-tight">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <Suspense fallback={null}>
        <SkillLayer container={grid} icons={icons} />
      </Suspense>
    </>
  );
};

export default SectionWrapper(Tech, "skills");
