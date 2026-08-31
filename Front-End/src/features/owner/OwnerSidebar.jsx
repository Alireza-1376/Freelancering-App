import AppLayout from "../../ui/AppLayout";
import Sidebar from "../../ui/Sidebar";
import SidebarNavLink from "../../ui/SidebarNavLink";
import { GoHome } from "react-icons/go";
import { GrProjects } from "react-icons/gr";

function OwnerSidebar() {
    return (
        <AppLayout>
            <Sidebar>
                <SidebarNavLink url="/owner/dashboard" title="خانه" Icon={GoHome}/>
                <SidebarNavLink url="/owner/projects" title="پروژه ها" Icon={GrProjects}/>
            </Sidebar>
        </AppLayout>
    )
}

export default OwnerSidebar;