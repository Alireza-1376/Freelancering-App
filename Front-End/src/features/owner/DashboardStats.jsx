import { HiCollection, HiCurrencyDollar, HiOutlineViewGrid } from "react-icons/hi";
import Stat from "./Stat";

function DashboardStats({ data }) {
    const { projects } = data.data
    const numOfProjects = projects.length;
    const assignedProjects = projects.filter(p => p.status == "CLOSED").length;
    const numOfProposals = projects.reduce((acc, curr) => {
        return acc + curr.proposals.length
    }, 0)

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Stat title="پروژه ها" Icon={HiOutlineViewGrid} numebr={numOfProjects} color="primary" />
            <Stat title="پروژه های واگذار شده" Icon={HiCurrencyDollar} numebr={assignedProjects} color="green" />
            <Stat title="درخواست ها" Icon={HiCollection} numebr={numOfProposals} color="red" />
        </div>
    )
}

export default DashboardStats;