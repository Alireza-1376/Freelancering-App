import Loading from "../../ui/Loading"
import useProposals from "../proposals/useProposals";
import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";

function OwnerDashboard() {
  const { data, isLoading } = useProposals()

  return (
    <div className="space-y-8">
      <DashboardHeader />
      {isLoading ? <Loading /> : <DashboardStats data={data} />}
    </div>
  )
}

export default OwnerDashboard;