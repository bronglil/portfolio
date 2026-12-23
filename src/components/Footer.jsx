import { CV_URL, CV_FILE_NAME } from "../constants";
import { useLanguage } from "../i18n";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

const Footer = () => {
  const { t, content: { profile } } = useLanguage();
  return (
  <footer className="border-t border-white/5 py-8 px-6 sm:px-16">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-secondary text-[14px]">
      <p>© {new Date().getFullYear()} {profile.name} · {profile.role}</p>
      <div className="flex items-center gap-5">
        <a href={CV_URL} download={CV_FILE_NAME} className="py-2 hover:text-white">{t.footer.cv}</a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 -m-2 hover:text-white"><GithubIcon width={18} height={18} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 -m-2 hover:text-white"><LinkedinIcon width={18} height={18} /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="p-2 -m-2 hover:text-white"><MailIcon width={18} height={18} /></a>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
