import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

import { styles } from "../styles";
import WhenVisible from "./canvas/WhenVisible";
import { profile, CV_URL, CV_FILE_NAME, experiences } from "../constants";
import { useLanguage } from "../i18n";

const JourneyGlobe = lazy(() => import("./canvas/JourneyGlobe"));
const STOPS = experiences.map((e) => e.location);
import { sajid } from "../assets";
import { GithubIcon, LinkedinIcon, MailIcon, FileIcon, ArrowIcon, DownloadIcon } from "./icons";

const socials = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: "CV", href: CV_URL, Icon: FileIcon },
];

// Cycles through the roles, like a slow rolodex.
const RoleRotator = ({ roles }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles]);
  const [first, ...rest] = roles[i].split(" ");
  return (
    <span className="relative block h-[2.2em] overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="absolute inset-0 whitespace-nowrap"
        >
          <span className="block text-outline">{first}</span>
          <span className="block text-ink">{rest.join(" ")}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Hero = () => {
  const { lang, t, content } = useLanguage();
  // Portrait tilts towards the mouse for a light 3D feel.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const glowX = useSpring(useTransform(mx, [-0.5, 0.5], [-30, 30]), { stiffness: 80, damping: 20 });

  // The glowing circle floats after the cursor, behind the text. Over a link or
  // button it waits where it is, and it goes home when the cursor leaves.
  const orb = useRef(null);
  const reducedMotion = useReducedMotion();
  const orbX = useSpring(0, { stiffness: 70, damping: 16 });
  const orbY = useSpring(0, { stiffness: 70, damping: 16 });
  const followCursor = (e) => {
    if (reducedMotion || e.target.closest("a, button")) return;
    const section = e.currentTarget.getBoundingClientRect();
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = orb.current;
    orbX.set(e.clientX - section.left - offsetLeft - offsetWidth / 2);
    orbY.set(e.clientY - section.top - offsetTop - offsetHeight / 2);
  };
  const orbHome = () => {
    orbX.set(0);
    orbY.set(0);
  };

  const onMove = (e) => {
    followCursor(e);
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={onMove}
      onMouseLeave={orbHome}
      className="relative w-full min-h-[100svh] overflow-hidden"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#915EFF]/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 w-[380px] h-[380px] rounded-full bg-teal-400/15 blur-[120px]" />
      <motion.div ref={orb} aria-hidden style={{ x: orbX, y: orbY }} className="pointer-events-none absolute top-[22%] right-[12%] w-10 h-10 hidden lg:block">
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full rounded-full bg-[#d8b4fe] shadow-[0_0_40px_10px_rgba(216,180,254,0.45)]"
        />
      </motion.div>

      <div className={`relative max-w-7xl mx-auto ${styles.paddingX} min-h-[100svh] pt-28 lg:pt-0 flex flex-col lg:flex-row lg:items-center`}>
        {/* Left: name */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-20 lg:w-[32%] lg:pl-10"
        >
          <p className="text-teal-300 text-[20px] sm:text-[26px] tracking-wide">{t.hero.hello}</p>
          <h1 className="text-ink font-semibold uppercase tracking-[0.04em] leading-[0.95] text-[56px] sm:text-[80px] xl:text-[96px]">
            {profile.name}
          </h1>
          <p className="lg:hidden mt-2 text-ink text-[20px] font-semibold">{content.profile.role}</p>
          <p className="mt-4 text-secondary text-[15px] sm:text-[16px] leading-[26px] max-w-sm">
            {content.profile.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={CV_URL} target="_blank" rel="noreferrer" className={styles.btnPrimary}>
              {t.hero.viewCv} <ArrowIcon />
            </a>
            <a href={CV_URL} download={CV_FILE_NAME} className={styles.btnGhost}>
              <DownloadIcon /> {t.hero.download}
            </a>
          </div>
          <div className="mt-5 flex items-start gap-2 text-[13px] leading-[20px] text-white-100/80">
            <span className="mt-[6px] w-2 h-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
            <div>
              <p>{t.hero.open} · {content.profile.location}</p>
              <p className="text-secondary">{t.hero.openMore}</p>
            </div>
          </div>
        </motion.div>

        {/* Centre: portrait */}
        <div className="relative z-10 flex-1 flex justify-center items-end self-stretch lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-24 pointer-events-none mt-8 lg:mt-0">
          <motion.div
            style={{ x: glowX }}
            className="absolute bottom-[6%] w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-full bg-teal-400/30 blur-[90px]"
          />
          {/* Spinning globe behind the portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.75, scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
            className="absolute bottom-[4%] lg:bottom-[10%] w-[82vw] h-[82vw] max-w-[380px] max-h-[380px] sm:max-w-[520px] sm:max-h-[520px] lg:w-[48vw] lg:h-[48vw] lg:max-w-[640px] lg:max-h-[640px]"
          >
            <WhenVisible>
              {(visible) => (
                <Suspense fallback={null}>
                  <JourneyGlobe stops={STOPS} spin visible={visible} />
                </Suspense>
              )}
            </WhenVisible>
          </motion.div>
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
            className="relative h-[44svh] sm:h-[54svh] lg:h-[66svh] max-h-[640px] max-w-[86vw] lg:max-w-[34vw] aspect-[579/659] drop-shadow-[0_0_35px_rgba(45,212,191,0.35)]"
          >
            <img
              src={sajid}
              alt={t.hero.portrait}
              className="w-full h-full object-contain object-bottom [mask-image:linear-gradient(to_top,transparent,black_25%)]"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Right: role */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative z-20 hidden lg:block lg:ml-auto lg:w-[30%] lg:pl-6"
        >
          <p className="text-teal-300 text-[24px] tracking-wide">{t.hero.roleIntro}</p>
          <div className={`font-bold uppercase leading-[1.1] ${
              lang === "fr" ? "text-[22px] lg:text-[30px] xl:text-[42px]" : "text-[30px] lg:text-[36px] xl:text-[50px]"
            }`}>
            <RoleRotator key={lang} roles={t.hero.roles} />
          </div>
          <p className="mt-3 text-secondary text-[15px]">{t.hero.degree}</p>
        </motion.div>
      </div>

      {/* Socials, vertical on the left like the reference */}
      <ul className="absolute left-6 bottom-10 z-20 hidden lg:flex flex-col gap-6">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="text-ink/70 hover:text-teal-300 transition-colors"
            >
              <Icon />
            </a>
          </li>
        ))}
      </ul>

      <a
        href={CV_URL}
        target="_blank"
        rel="noreferrer"
        className="absolute right-8 bottom-10 z-20 hidden lg:inline-flex items-center gap-2 text-ink/70 hover:text-ink tracking-[0.3em] text-[14px] transition-colors"
      >
        {t.hero.resume} <FileIcon width={16} height={16} />
      </a>
    </section>
  );
};

export default Hero;
