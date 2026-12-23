import { lazy, Suspense, useMemo, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import WhenVisible from "./canvas/WhenVisible";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { profile, experiences } from "../constants";
import { useLanguage } from "../i18n";

const JourneyGlobe = lazy(() => import("./canvas/JourneyGlobe"));
const STOPS = experiences.map((e) => e.location);
const HOME = { lat: 48.4545, lon: -2.0473, countryId: "250" };
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

const SERVICE = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
const TEMPLATE = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
const EMAILJS_READY = Boolean(SERVICE && TEMPLATE && PUBLIC_KEY);

const inputClass =
  "bg-tertiary py-3.5 px-5 placeholder:text-secondary/70 text-white rounded-lg outline-none border border-white/5 focus:border-[#915EFF]/70 font-medium transition-colors";

const Contact = () => {
  const { t } = useLanguage();
  const c = t.contact;
  const home = useMemo(() => ({ ...HOME, here: c.here, label: c.place }), [c]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Without EmailJS keys (e.g. not set on the host), fall back to the
    // visitor's own mail app rather than failing.
    if (!EMAILJS_READY) {
      const subject = encodeURIComponent(`${c.subject} ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    emailjs
      .send(
        SERVICE,
        TEMPLATE,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("sent");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error(error);
          setStatus("error");
        }
      );
  };

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      <motion.div variants={slideIn("left", "tween", 0.2, 1)} className={`flex-[0.8] ${styles.card} bg-black-100 p-8`}>
        <p className={styles.sectionSubText}>{c.sub}</p>
        <h3 className={styles.sectionHeadText}>{c.head}</h3>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className={`${styles.chip} inline-flex items-center gap-2 hover:text-white`}>
            <MailIcon width={16} height={16} /> {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${styles.chip} inline-flex items-center gap-2 hover:text-white`}>
            <LinkedinIcon width={16} height={16} /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={`${styles.chip} inline-flex items-center gap-2 hover:text-white`}>
            <GithubIcon width={16} height={16} /> GitHub
          </a>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2">{c.name}</span>
            <input required type="text" name="name" value={form.name} onChange={handleChange} placeholder={c.namePlaceholder} className={inputClass} />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2">{c.email}</span>
            <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder={c.emailPlaceholder} className={inputClass} />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2">{c.message}</span>
            <textarea required rows={6} name="message" value={form.message} onChange={handleChange} placeholder={c.messagePlaceholder} className={inputClass} />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status === "sending"} className={`${styles.btnPrimary} disabled:opacity-60`}>
              {status === "sending" ? c.sending : c.send}
            </button>
            {status === "sent" && <p className="text-emerald-300 text-[14px]">{c.sent}</p>}
            {status === "error" && (
              <p className="text-rose-300 text-[14px]">
                {c.error}{" "}
                <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
            )}
          </div>
        </form>
      </motion.div>

      <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="relative xl:flex-1 xl:h-auto md:h-[550px] h-[340px]">
        <div className="pointer-events-none absolute inset-[15%] rounded-full bg-[#915EFF]/25 blur-[80px]" />
        <WhenVisible>
          {(visible) => (
            <Suspense fallback={null}>
              <JourneyGlobe stops={STOPS} home={home} visible={visible} />
            </Suspense>
          )}
        </WhenVisible>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
