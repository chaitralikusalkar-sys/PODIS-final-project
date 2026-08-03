import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";
import "./Settings.css";

function Settings() {

  const {
    language,
    setLanguage,
    notifications,
    setNotifications,
    responseMode,
    setResponseMode,
  } = useContext(SettingsContext);

  const handleSave = () => {

    alert(`✅ Settings Saved Successfully!

Language: ${language}

Notifications: ${notifications ? "Enabled" : "Disabled"}

AI Response Mode: ${responseMode}

Your changes will be applied to future AI responses.`);

  };

  return (

    <div className="settings-page">

      <div className="settings-header">

        <h1>⚙️ Settings</h1>

        <p>
          Customize your PODIS AI experience.
        </p>

      </div>

      <div className="settings-card">

        {/* Language */}

        <div className="setting-group">

          <label>🌐 Language</label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >

            <option value="English">
              English
            </option>

            <option value="Hindi">
              Hindi
            </option>

            <option value="Marathi">
              Marathi
            </option>

          </select>

        </div>

        {/* Notifications */}

        <div className="setting-group">

          <label>🔔 Notifications</label>

          <label className="switch">

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

            <span className="slider"></span>

          </label>

        </div>

        {/* AI Response Mode */}

        <div className="setting-group">

          <label>🤖 AI Response Mode</label>

          <select
            value={responseMode}
            onChange={(e) =>
              setResponseMode(e.target.value)
            }
          >

            <option value="Balanced">
              Balanced
            </option>

            <option value="Creative">
              Creative
            </option>

            <option value="Precise">
              Precise
            </option>

          </select>

        </div>

        <button
          className="save-btn"
          onClick={handleSave}
        >
          Save Settings
        </button>

      </div>

    </div>

  );

}

export default Settings;