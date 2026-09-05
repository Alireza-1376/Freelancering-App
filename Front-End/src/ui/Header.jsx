import HeaderAvatar from "../features/authentication/HeaderAvatar";
import useUser from "../features/authentication/useUser"
import HeaderMenu from "./HeaderMenu";
import { FaBars } from "react-icons/fa6";
function Header({ onMenuClick }) {
    const { isLoading, user } = useUser()

    return (
        <div className="flex flex-row md:justify-end items-center justify-between w-full border-b dark:bg-secondary-700  dark:border-secondary-500 border-secondary-200">
            <div className="flex md:hidden">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="باز کردن منو"
                    className="p-4 text-secondary-700 cursor-pointer dark:text-secondary-0"
                >
                    <FaBars size={20} />
                </button>
            </div>
            <div className={`flex items-center justify-end gap-x-8 p-4 
        ${isLoading ? "blur-sm opacity-50" : ""}
        `}>
                <HeaderAvatar user={user} />
                <HeaderMenu />
            </div>
        </div>
    )
}

export default Header;