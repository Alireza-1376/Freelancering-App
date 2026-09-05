import { HiCollection, HiOutlineViewGrid } from "react-icons/hi";
import Stat from "./Stat";
import toFarsiNumber from "../../utils/toFarsiNumber";
import { FaUser } from "react-icons/fa";

function DashboardStats({ proposals, projects, users }) {
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Stat title="درخواست ها" Icon={HiOutlineViewGrid} numebr={toFarsiNumber(proposals.length)} color="primary" />
            <Stat title="پروژه ها" Icon={HiCollection} numebr={toFarsiNumber(projects.length)} color="green" />
            <Stat title="کاربران" Icon={FaUser} numebr={toFarsiNumber(users.length)} color="red" />
        </div>
    )
}

export default DashboardStats;