import AppLayout from "../../ui/AppLayout";
import Sidebar from "../../ui/Sidebar";
import SidebarNavLink from "../../ui/SidebarNavLink";
import { FiClipboard } from "react-icons/fi";
import { GoHome } from "react-icons/go";
import { GrProjects } from "react-icons/gr";
function FreelancerSidebar() {
    return (
        <AppLayout>
            <Sidebar>
                <SidebarNavLink url="dashboard" title="خانه" Icon={GoHome}/>
                <SidebarNavLink url="projects" title="پروژه ها" Icon={GrProjects}/>
                <SidebarNavLink url="proposals" title="درخواست ها" Icon={FiClipboard}/>
            </Sidebar>
        </AppLayout>
    )
}

export default FreelancerSidebar;