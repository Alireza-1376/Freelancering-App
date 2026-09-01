import { HiCollection, HiCurrencyDollar, HiOutlineViewGrid } from "react-icons/hi";
import { PiCurrencyCircleDollar } from "react-icons/pi";
import { FiCheckCircle } from "react-icons/fi";
import Stat from "./Stat";
import toFarsiNumber from "../../utils/toFarsiNumber";

function DashboardStats({ data }) {
    const { proposals } = data.data
    const acceptedProposals = proposals.filter((f) => {
        return f.status == 2;
    })

    const totalPrice = acceptedProposals.reduce((acc, curr) => {
        return acc + curr.price
    }, 0)

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Stat title="درخواست ها" Icon={HiOutlineViewGrid} numebr={toFarsiNumber(proposals.length)} color="primary" />
            <Stat title="درخواست های تایید شده" Icon={FiCheckCircle} numebr={toFarsiNumber(acceptedProposals.length)} color="green" />
            <Stat title="کیف پول" Icon={PiCurrencyCircleDollar} numebr={toFarsiNumber(totalPrice)} color="red" />
        </div>
    )
}

export default DashboardStats;