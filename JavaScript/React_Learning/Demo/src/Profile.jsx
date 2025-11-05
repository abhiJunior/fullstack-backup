import React from "react";
import { useState } from "react";
import { useContext } from "react";
import { SettingContext } from "./SettingsContext";
function Profile() {
    
    const {theme,language} = useContext(SettingContext)
    
  return (
    <div style={{ color: theme === "light" ? "black" : "white" }}>
      Profile Page in {language}
    </div>
  );
}

export default Profile;
