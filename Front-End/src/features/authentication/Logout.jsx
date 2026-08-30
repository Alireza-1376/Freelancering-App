import { MdLogout } from "react-icons/md";
import useLogout from "./useLogout";

function Logout() {
    const { mutateAsync, isPending } = useLogout()
    return (
        <div className="flex items-center">
            <button onClick={mutateAsync} className="cursor-pointer">
                <MdLogout className="w-6 h-6 text-secondary-600 dark:text-secondary-200" />
            </button>
        </div>
    )
}

export default Logout;