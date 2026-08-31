import { NavLink } from "react-router-dom";

function SidebarNavLink({ url, title , Icon}) {
    const NavLinkStyle = "flex items-center gap-2 p-2 rounded-md transition-all duration-200"
    return (
        <li>
            <NavLink to={url} className={({ isActive }) => (
                isActive ? `${NavLinkStyle} text-primary-700 dark:bg-secondary-500 dark:text-primary-200 bg-primary-100/50` :
                    `${NavLinkStyle}`
            )}>
                <Icon size={20} />
                <span>{title}</span>
            </NavLink>
        </li>
    )
}

export default SidebarNavLink;