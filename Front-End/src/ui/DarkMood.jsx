import { useContext } from "react";
import { ImIcoMoon, ImSun } from "react-icons/im";
import { FaRegMoon } from "react-icons/fa";
import { DarkModeContext } from "../context/DarkModeContext";

function DarkMood() {
    const { isDarkMode, toggleDarkMode } = useContext(DarkModeContext);

    return (
        <div className="flex">
            <button className="cursor-pointer" onClick={toggleDarkMode}>
                {isDarkMode ?
                    <ImSun className="w-5 h-5 text-primary-900" />
                    :
                    <FaRegMoon className="w-5 h-5 text-primary-900" />
                }
            </button>
        </div>
    )
}

export default DarkMood;