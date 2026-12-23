import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { LanguageProvider, detectLanguage } from "./i18n";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// Wait for the language first, so the page never flashes in the wrong one.
detectLanguage().then((lang) =>
  root.render(
    <React.StrictMode>
      <LanguageProvider initial={lang}>
        <App />
      </LanguageProvider>
    </React.StrictMode>
  )
);
