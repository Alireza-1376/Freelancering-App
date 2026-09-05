import useProjects from "../../hooks/useProjects";
import Loading from "../../ui/Loading";
import useProposals from "../proposals/useProposals";
import AdminHeader from "./AdminHeader";
import DashboardStats from "./DashboardStats";
import useAdminUsers from "./useAdminUsers";

function AdminDashboard() {
    const { isLoading: isLoading1, data: proposals } = useProposals();
    const { isLoading: isLoading2, data: projects } = useProjects();
    const { isLoading: isLoading3, data: users } = useAdminUsers();
    
    return (
        <div className="space-y-8">
            <AdminHeader />
            {isLoading1 || isLoading2 || isLoading3 ? <Loading /> : <DashboardStats users={users && users.users}  projects={projects && projects.data.projects} proposals={proposals && proposals.data.proposals} />}
        </div>
    )
}

export default AdminDashboard;