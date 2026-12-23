import { createContext, useContext, useEffect, useState } from "react";

// Dark and light mode. The visitor's system setting decides, and keeps
// deciding, until they pick the other mode with the switch in the menu bar.
// index.html sets the first theme before the page paints; the colours
// themselves are the CSS variables in index.css.
const KEY = "theme";
const BAR = { dark: "#141517", light: "#e6e9eb" };
const systemQuery = window.matchMedia("(prefers-color-scheme: light)");
const systemTheme = () => (systemQuery.matches ? "light" : "dark");

const readChoice = () => {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};
const saveChoice = (choice) => {
  try {
    if (choice) localStorage.setItem(KEY, choice);
    else localStorage.removeItem(KEY);
  } catch {
    // private browsing: the choice lasts for this visit only
  }
};

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [system, setSystem] = useState(systemTheme);
  const [choice, setChoice] = useState(readChoice);
  const theme = choice || system;

  useEffect(() => {
    const onChange = () => setSystem(systemTheme());
    systemQuery.addEventListener("change", onChange);
    return () => systemQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR[theme]);
  }, [theme]);

  // Switching back to the system's own mode means following the system again.
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    const kept = next === system ? null : next;
    saveChoice(kept);
    setChoice(kept);
  };

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
