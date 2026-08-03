import { createContext, useState, useEffect } from "react";

export const SettingsContext = createContext();

function SettingsProvider({ children }) {

  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "English"
  );

  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem("notifications")) ?? true
  );

  // NEW
  const [responseMode, setResponseMode] = useState(
    localStorage.getItem("responseMode") || "Balanced"
  );

  // Save language
  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  // Save notifications
  useEffect(() => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  // NEW
  useEffect(() => {
    localStorage.setItem("responseMode", responseMode);
  }, [responseMode]);

  return (
    <SettingsContext.Provider
      value={{
        language,
        setLanguage,

        notifications,
        setNotifications,

        responseMode,
        setResponseMode,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export default SettingsProvider;