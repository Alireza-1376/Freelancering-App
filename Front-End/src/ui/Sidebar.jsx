import { NavLink } from "react-router-dom"
import { GoHome } from "react-icons/go";
import { GoProjectSymlink } from "react-icons/go";
function Sidebar() {
    const NavLinkStyle = "flex items-center gap-2 p-2 rounded-md transition-all duration-200"
    return (
        <div className="border-l border-secondary-200 dark:border-secondary-500 row-start-1 row-end-3 p-4">
            <ul className="flex flex-col gap-4">
                <li>
                    <NavLink to="/owner/dashboard" className={({ isActive }) => (
                        isActive ? `${NavLinkStyle} text-primary-700 dark:bg-secondary-500 dark:text-primary-200 bg-primary-100/50` :
                            `${NavLinkStyle}`
                    )}>
                        <GoHome size={20} />
                        <span>خانه</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/owner/projects" className={({ isActive }) => (
                        isActive ? `${NavLinkStyle} text-primary-700 dark:bg-secondary-500 dark:text-primary-200 bg-primary-100/50` :
                            `${NavLinkStyle}`
                    )}>
                        <GoProjectSymlink size={20} />
                        <span>پروژه ها</span>
                    </NavLink>
                </li>
            </ul>

        </div>
    )
}

export default Sidebar