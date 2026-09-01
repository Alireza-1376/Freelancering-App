import Table from "../../ui/Table";
import shortenText from "../../utils/shortenText";
import toFarsiNumber from "../../utils/toFarsiNumber";

const STATUS = [
    {
        title: "رد شده",
        className: "bg-error"
    },
    {
        title: "در انتظار تایید",
        className: "bg-secondary-500"
    },
    {
        title: "تایید شده",
        className: "bg-success"
    }
]

function ProposalsTable({ proposals }) {
    
    return (
        <Table>
            <Table.Header>
                <Table.RowHead>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">#</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">توضیحات</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">زمان تحویل</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">هزینه</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">وضعیت</th>
                </Table.RowHead>
            </Table.Header>
            <Table.Body>
                {proposals && proposals.map((proposal, index) => (
                    <Table.RowBody key={proposal._id}>
                        <td className="p-4 text-gray-400 text-center dark:text-secondary-50">{index + 1}</td>
                        <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{shortenText(proposal.description, 30)}</td>
                        <td className="p-4 flex items-center gap-1 justify-center text-gray-600 text-center dark:text-secondary-50">
                            <span>
                                {toFarsiNumber(proposal.duration)}
                            </span>
                            <span>روز</span>
                        </td>
                        <td className="p-4 text-gray-800 text-center dark:text-secondary-50">{toFarsiNumber(proposal.price)}</td>
                        <td className="p-4 text-white text-center dark:text-secondary-50">
                            <span className={`${STATUS[proposal.status].className} px-2 rounded-full`}>
                                {STATUS[proposal.status].title}
                            </span>
                        </td>

                    </Table.RowBody>
                ))}
            </Table.Body>
        </Table>
    )
}

export default ProposalsTable