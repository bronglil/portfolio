import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { LanguageProvider, detectLanguage } from "./i18n";
import { ThemeProvider } from "./theme";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// Wait for the language first, so the page never flashes in the wrong one.
detectLanguage().then((lang) =>
  root.render(
    <React.StrictMode>
      <ThemeProvider>
        <LanguageProvider initial={lang}>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </React.StrictMode>
  )
);
