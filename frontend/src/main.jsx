
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import ThemeProvider from "./context/ThemeContext";
import SettingsProvider from "./context/SettingsContext";
import AuthProvider from "./context/AuthContext";

import "./styles/theme.css";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <SettingsProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </SettingsProvider>
    </ThemeProvider>
  </React.StrictMode>
);