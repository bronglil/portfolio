import React, { useEffect, useState } from "react";

import { styles } from "../styles";
import { CV_URL, CV_FILE_NAME } from "../constants";
import { useLanguage } from "../i18n";
import LanguageSwitch from "./LanguageSwitch";
import ThemeSwitch from "./ThemeSwitch";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const { t, content: { navLinks, profile } } = useLanguage();
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently on screen.
  useEffect(() => {
    const targets = navLinks
      .map((n) => document.getElementById(n.id))
      .filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `${active === id ? "text-ink" : "text-secondary"} hover:text-ink transition-colors`;

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-30 transition-colors ${
        scrolled ? "bg-primary/90 backdrop-blur border-b border-ink/5" : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <a
          href="#top"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="" className="w-9 h-9 object-contain" />
          <p className="text-ink text-[18px] font-bold">
            Sajid
            <span className="xl:inline hidden text-secondary font-medium">
              {" "}
              · {profile.role}
            </span>
          </p>
        </a>

        <ul className="list-none hidden lg:flex flex-row items-center gap-3 xl:gap-4 2xl:gap-6">
          {navLinks.map((nav) => (
            <li key={nav.id} className={`${linkClass(nav.id)} text-[14px] xl:text-[15px] 2xl:text-[16px] font-medium whitespace-nowrap`}>
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
          <li>
            <a href={CV_URL} download={CV_FILE_NAME} className={`${styles.btnPrimary} !px-3 xl:!px-4 !py-2 text-[14px] xl:text-[15px] whitespace-nowrap`}>
              {t.nav.cv}
            </a>
          </li>
          <li>
            <ThemeSwitch />
          </li>
          <li>
            <LanguageSwitch />
          </li>
        </ul>

        <div className="lg:hidden flex flex-1 justify-end items-center gap-3">
          <ThemeSwitch />
          <LanguageSwitch />
          <button
            type="button"
            aria-label={toggle ? t.nav.close : t.nav.open}
            aria-expanded={toggle}
            onClick={() => setToggle(!toggle)}
          >
            <img src={toggle ? close : menu} alt="" className="menu-icon w-[28px] h-[28px] object-contain" />
          </button>

          <div
            className={`${
              toggle ? "flex" : "hidden"
            } p-6 bg-tertiary border border-ink/10 absolute top-16 right-0 mx-4 my-2 min-w-[200px] z-10 rounded-xl shadow-card`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li key={nav.id} className={`${linkClass(nav.id)} font-medium text-[16px]`}>
                  <a href={`#${nav.id}`} onClick={() => setToggle(false)}>
                    {nav.title}
                  </a>
                </li>
              ))}
              <li>
                <a href={CV_URL} download={CV_FILE_NAME} className={`${styles.btnPrimary} !px-4 !py-2 text-[15px]`}>
                  {t.nav.cv}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
