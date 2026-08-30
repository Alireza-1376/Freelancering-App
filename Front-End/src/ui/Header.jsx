import HeaderAvatar from "../features/authentication/HeaderAvatar";
import useUser from "../features/authentication/useUser"
import HeaderMenu from "./HeaderMenu";

function Header() {
    const { isLoading, user } = useUser()

    return (
        <div className={`flex items-center justify-end gap-x-8 p-4 dark:bg-secondary-700 bg-white border-b dark:border-secondary-500 border-secondary-200
        ${isLoading ? "blur-sm opacity-50" : ""}
        `}>
            <HeaderAvatar user={user} /> 
            <HeaderMenu />
        </div>
    )
}

export default Header;