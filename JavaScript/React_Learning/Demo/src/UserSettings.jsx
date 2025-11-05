import React from "react";
// import { useContext } from "react";
// import { SettingsContext } from "./SettingsContext";

import { useContext } from "react";
import { SettingContext } from "./SettingsContext";

function UserSettings() {
  const {theme,language,setTheme,setLanguage} = useContext(SettingContext)
  return (
    <div>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme 
      </button>
      <span>{theme}</span>
      <button
        onClick={() =>
          setLanguage(language === "English" ? "Spanish" : "English")
        }
      >
        Toggle Language
      </button>
      <span>{language}</span>
    </div>
  );
}

export default UserSettings;
