import "@fontsource/inter";
import React from "react";
import ReactDOM from "react-dom/client";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import App from "./App";

import ThemeProvider from "./context/ThemeContext";
import SettingsProvider from "./context/SettingsContext";
import AuthProvider from "./context/AuthContext";

import "./index.css";
import "./styles/theme.css";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <SettingsProvider>
        <AuthProvider>

          <App />

          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme="dark"
          />

        </AuthProvider>
      </SettingsProvider>
    </ThemeProvider>
  </React.StrictMode>
);