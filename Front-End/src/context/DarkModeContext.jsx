import { createContext, useEffect, useState } from "react";

export const DarkModeContext = createContext();

function DarkModeProvider({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const value = JSON.parse(localStorage.getItem("isDarkMode")) || null
        return value ? value : false
    });

    useEffect(() => {
        const mq = window.matchMedia(
            "(prefers-color-scheme: dark)"
        );
        if (mq.matches) {
            setIsDarkMode(true);
        }
    }, [])

    useEffect(() => {
        localStorage.setItem("isDarkMode", JSON.stringify(isDarkMode))
    }, [isDarkMode])

    function toggleDarkMode() {
        setIsDarkMode(prev => !prev)
    }

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
    }, [isDarkMode])

    return <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>{children}</DarkModeContext.Provider>
}

export default DarkModeProvider;
