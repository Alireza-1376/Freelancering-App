import { GoHome } from "react-icons/go";
import AppLayout from "../../ui/AppLayout";
import Sidebar from "../../ui/Sidebar";
import SidebarNavLink from "../../ui/SidebarNavLink";
import { GrProjects } from "react-icons/gr";
import { FiClipboard } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";

function AdminSidebar() {
    return (
        <AppLayout>
            <Sidebar>
                <SidebarNavLink url="dashboard" title="خانه" Icon={GoHome} />
                <SidebarNavLink url="users" title="کاربران" Icon={FaRegUser} />
                <SidebarNavLink url="projects" title="پروژه ها" Icon={GrProjects} />
                <SidebarNavLink url="proposals" title="درخواست ها" Icon={FiClipboard} />
            </Sidebar>
        </AppLayout>
    )
}

export default AdminSidebar;