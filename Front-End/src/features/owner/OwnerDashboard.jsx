import Loading from "../../ui/Loading";
import useOwnerProjects from "../projects/useOwnerProjects";
import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";

function OwnerDashboard() {
    const { isLoading, data } = useOwnerProjects()
    if (isLoading) return <Loading width={50} height={50} />
    return (
        <div className="space-y-8">
            <DashboardHeader />
            <DashboardStats data={data} />
        </div>
    )
}

export default OwnerDashboard;