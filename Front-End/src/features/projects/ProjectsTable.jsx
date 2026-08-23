import Loading from "../../ui/Loading";
import shortenText from "../../utils/shortenText";
import toFarsiNumber from "../../utils/toFarsiNumber";
import toLocalDateShort from "../../utils/toLocalDateShort";
import useOwnerProjects from "./useOwnerProjects";

function ProjectsTable() {
    const { isLoading, data } = useOwnerProjects()
    const projects = data?.data.projects

    if (isLoading) {
        return <Loading height={60} width={60} />
    }
    if (projects.length == 0) {
        return <h2>پروژه ای یافت نشد</h2>
    }
    return (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-250 border-collapse text-right text-sm">
                <thead>
                    <tr className="border-b font-Vazir-Bold border-gray-100 bg-gray-50 text-gray-500">
                        <th className="p-4 font-medium text-center">#</th>
                        <th className="p-4 font-medium text-center">عنوان پروژه</th>
                        <th className="p-4 font-medium text-center">دسته‌بندی</th>
                        <th className="p-4 font-medium text-center">بودجه</th>
                        <th className="p-4 font-medium text-center">ددلاین</th>
                        <th className="p-4 font-medium text-center">تگ‌ها</th>
                        <th className="p-4 font-medium text-center">فریلنسر</th>
                        <th className="p-4 font-medium text-center">وضعیت</th>
                        <th className="p-4 font-medium text-center">عملیات</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((project, index) => (
                        <tr
                            key={project._id}
                            className="border-b border-gray-50 transition-colors hover:bg-gray-50/50"
                        >
                            <td className="p-4 text-gray-400 text-center">{index + 1}</td>
                            <td className="p-4 font-medium text-gray-800 text-center">{shortenText(project.title,30)}</td>
                            <td className="p-4 text-gray-600 text-center">{project.category.title}</td>
                            <td className="p-4 text-gray-800 text-center">{toFarsiNumber(project.budget)}</td>
                            <td className="p-4 text-gray-600 text-center">{toLocalDateShort(project.deadline)}</td>
                            <td className="p-4 text-center">
                                <div className="flex flex-wrap justify-center gap-1.5">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-primary-100/50 px-2.5 py-0.5 text-xs text-primary-600"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td className="p-4">
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-gray-700 text-sm">{project.freelancer?.name || "-"}</span>
                                </div>
                            </td>
                            <td className="p-4 text-center">
                                <span
                                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium`}
                                >
                                    {project.status == "OPEN" ? <span className="bg-success text-white px-2 rounded-full">باز</span> : <span className="bg-error text-white px-2 rounded-full">بسته</span>}
                                </span>
                            </td>
                            <td className="p-4">
                                <div className="flex items-center justify-center gap-2">
                                    ...
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

}

export default ProjectsTable;
