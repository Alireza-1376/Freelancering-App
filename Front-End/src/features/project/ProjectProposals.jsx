import Table from "../../ui/Table";
import shortenText from "../../utils/shortenText";
import toFarsiNumber from "../../utils/toFarsiNumber";
import ChangeStatus from "./ChangeStatus";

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

function ProjectProposals({ proposals }) {
    if (proposals?.length == 0) {
        return <h2 className="font-Vazir-Bold">درخواستی ثبت نشده است.</h2>
    }
    return (
        <Table>
            <Table.Header>
                <Table.RowHead>
                    <th className="p-4 font-medium text-center">#</th>
                    <th className="p-4 font-medium text-center">فریلنسر</th>
                    <th className="p-4 font-medium text-center">توضیحات</th>
                    <th className="p-4 font-medium text-center">زمان تحویل</th>
                    <th className="p-4 font-medium text-center">هزینه</th>
                    <th className="p-4 font-medium text-center">وضعیت</th>
                    <th className="p-4 font-medium text-center">عملیات</th>
                </Table.RowHead>
            </Table.Header>
            <Table.Body>
                {proposals && proposals.map((proposal, index) => (
                    <Table.RowBody key={proposal._id}>
                        <td className="p-4 text-gray-400 text-center">{index + 1}</td>
                        <td className="p-4 text-gray-600 text-center">{proposal.user.name}</td>
                        <td className="p-4 font-medium text-gray-800 text-center">{shortenText(proposal.description, 30)}</td>
                        <td className="p-4 text-gray-800 text-center">{proposal.duration}</td>
                        <td className="p-4 text-gray-600 text-center">{toFarsiNumber(proposal.price)}</td>
                        <td className={`p-4 text-white text-center w-32`}>
                            <span className={`${STATUS[proposal.status].className} px-2 rounded-full`}>
                                {STATUS[proposal.status].title}
                            </span>
                        </td>
                        <td className="text-center">
                            <ChangeStatus proposalId={proposal._id} />
                        </td>
                    </Table.RowBody>
                ))}
            </Table.Body>
        </Table>
    )
}

export default ProjectProposals;