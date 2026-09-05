import Table from "../../../ui/Table"
import toFarsiNumber from "../../../utils/toFarsiNumber";
import useAdminUsers from "../useAdminUsers"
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

function Users() {
    const { isLoading, data } = useAdminUsers();
    const users = data ? data.users : []
    if (users?.length == 0) {
        return <h2 className="text-xl font-Vazir-Bold">پروژه ای وجود ندارد</h2>
    }
    return (
        <div className="mt-2 space-y-8">
            <h2 className="text-xl font-Vazir-Bold">کاربران</h2>
            <Table>
                <Table.Header>
                    <Table.RowHead>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">#</th>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">نام</th>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">ایمیل</th>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">شماره موبایل</th>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">نقش</th>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">وضعیت</th>
                        <th className="p-4 font-medium text-center dark:text-secondary-50">عملیات</th>
                    </Table.RowHead>
                </Table.Header>
                <Table.Body>
                    {users && users.map((user, index) => (
                        <Table.RowBody key={user._id}>
                            <td className="p-4 text-gray-400 text-center dark:text-secondary-50">{index + 1}</td>
                            <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{user.name}</td>
                            <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{user.email}</td>
                            <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{toFarsiNumber(user.phoneNumber)}</td>
                            <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{user.role}</td>
                            <td className="p-4 text-white text-center dark:text-secondary-50">
                                <span className={`${STATUS[user.status].className} px-2 rounded-full`}>
                                    {STATUS[user.status].title}
                                </span>
                            </td>
                            <td className="p-4 text-gray-800 text-center dark:text-secondary-50">
                                <ChangeStatus userId={user._id} />
                            </td>
                        </Table.RowBody>
                    ))}
                </Table.Body>
            </Table>
        </div>
    )
}

export default Users