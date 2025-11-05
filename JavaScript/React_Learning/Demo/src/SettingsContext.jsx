import { createContext } from "react";
import { useState } from "react";
export const SettingContext = createContext()

const SettingProvider = ({children})=>{
    const [theme, setTheme] = useState("light");
    const [language, setLanguage] = useState("English");
    return (
        <SettingContext.Provider value={{theme,setTheme,language,setLanguage}}>
            {children}
        </SettingContext.Provider>
    )
}

export default SettingProvider