import { createContext, useContext, useEffect, useMemo, useState } from "react";

import * as en from "../constants";
import * as fr from "./fr";
import { ui } from "./ui";

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
];
const isSupported = (code) => LANGUAGES.some((l) => l.code === code);
const STORAGE_KEY = "lang";

// `id` stays the same in every language, so React keeps the same elements (and
// their finished entrance animations) when the visitor switches.
const english = {
  profile: en.profile,
  navLinks: en.navLinks,
  services: en.services,
  experiences: en.experiences,
  education: en.education,
  projects: en.projects.map((p) => ({ ...p, id: p.name })),
  languages: en.languages.map((l) => ({ ...l, id: l.name })),
  hobbies: en.hobbies,
  award: en.award,
  skillGroup: (name) => name,
  skillItem: (name) => name,
  skillTag: () => undefined,
};

const french = {
  profile: { ...en.profile, ...fr.profile },
  navLinks: en.navLinks.map((n) => ({ ...n, title: fr.navLinks[n.id] || n.title })),
  services: en.services.map((s) => ({ ...s, ...fr.services[s.icon] })),
  experiences: en.experiences.map((e) => {
    const t = fr.experiences[e.company_name];
    return { ...e, ...t, location: { ...e.location, ...t?.location } };
  }),
  education: en.education.map((e) => ({ ...e, ...fr.education[e.level] })),
  projects: english.projects.map((p) => ({ ...p, ...fr.projects[p.id] })),
  languages: english.languages.map((l) => ({ ...l, ...fr.languages[l.id] })),
  hobbies: en.hobbies.map((h) => ({ ...h, name: fr.hobbies[h.icon] || h.name })),
  award: { ...en.award, ...fr.award },
  skillGroup: (name) => fr.skillGroups[name] || name,
  skillItem: (name) => fr.skillItems[name]?.[0] || name,
  skillTag: (name) => fr.skillItems[name]?.[1],
};

const CONTENT = { en: english, fr: french };

// What the visitor asked for: a ?lang=fr link wins, then their last choice.
const chosenLanguage = () => {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isSupported(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isSupported(saved)) return saved;
  } catch {
    // storage blocked: use the default
  }
  return null;
};

// Otherwise the default for their country (see api/language.js): French in
// French-speaking countries, English everywhere else. Falls back to English if
// the answer is slow or missing, e.g. with the local dev server.
export const detectLanguage = async () => {
  const chosen = chosenLanguage();
  if (chosen) return chosen;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch("/api/language", { signal: controller.signal });
    const { lang } = await res.json();
    return isSupported(lang) ? lang : "en";
  } catch {
    return "en";
  } finally {
    clearTimeout(timer);
  }
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ initial, children }) => {
  const [lang, setLangState] = useState(initial);

  const value = useMemo(() => {
    const setLang = (code) => {
      setLangState(code);
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // storage blocked: the choice lasts for this visit only
      }
      // keep a shared ?lang= link in step with the choice
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", code);
        window.history.replaceState(null, "", url);
      }
    };
    return { lang, setLang, t: ui[lang], content: CONTENT[lang] };
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", ui[lang].description);
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
