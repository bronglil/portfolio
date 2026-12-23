import { LANGUAGES, useLanguage } from "../i18n";

const LanguageSwitch = () => {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.language} className="inline-flex rounded-full border border-white/15 p-0.5">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          aria-label={l.name}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-2.5 py-1 text-[13px] font-semibold transition-colors ${
            lang === l.code ? "bg-[#915EFF] text-white" : "text-secondary hover:text-white"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
