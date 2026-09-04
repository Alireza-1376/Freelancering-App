import { useState } from "react";
import Loading from "../../ui/Loading";
import Table from "../../ui/Table";
import shortenText from "../../utils/shortenText";
import toFarsiNumber from "../../utils/toFarsiNumber";
import toLocalDateShort from "../../utils/toLocalDateShort";
import useOwnerProjects from "./useOwnerProjects";
import { CiEdit } from "react-icons/ci";
import { IoEye, IoTrashOutline } from "react-icons/io5";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import useDeleteOwnerProject from "./useDeleteOwnerProject";
import CreateProjectForm from "./CreateProjectForm";
import StatusToggle from "./StatusToggle";
import { Link } from "react-router-dom"

function ProjectsTable() {
    const [editProjectId, setEditProjectId] = useState(null);
    const [deleteProjectId, setDeleteProjectId] = useState(null);
    const [addProject, setAddProject] = useState(false)
    const { isLoading, data } = useOwnerProjects()
    const projects = data ? data.data.projects : []

    const { mutateAsync, isPending } = useDeleteOwnerProject()

    if (isLoading) {
        return <Loading height={60} width={60} />
    }


    return (
        <>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-Vazir-Bold">پروژه های شما</h2>
                <div>
                    <button onClick={(e) => { e.stopPropagation(); setAddProject(true) }} className="flex items-center gap-2 bg-primary-900 dark:text-secondary-50 text-white px-4 py-1 rounded-md hover:shadow-lg hover:shadow-primary-200 cursor-pointer transition-all duration-200">
                        <span className="text-2xl">+</span>
                        <span>اضافه کردن پروژه</span>
                    </button>
                    <Modal
                        open={addProject}
                        title="اضافه کردن پروژه جدید"
                        close={() => { setAddProject(false) }}>
                        <CreateProjectForm close={() => { setAddProject(false) }} />
                    </Modal>
                </div>
            </div>
            {projects.length == 0 ? <h2 className="font-Vazir-Bold text-center">پروژه ای یافت نشد</h2> :
                <Table>
                    <Table.Header>
                        <Table.RowHead>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">#</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">عنوان پروژه</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">دسته‌بندی</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">بودجه</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">ددلاین</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">تگ‌ها</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">فریلنسر</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">وضعیت</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">عملیات</th>
                            <th className="p-4 font-medium text-center dark:text-secondary-50">درخواست ها</th>
                        </Table.RowHead>
                    </Table.Header>
                    <Table.Body>
                        {projects.map((project, index) => (
                            <Table.RowBody key={project._id}>
                                <td className="p-4 text-gray-400 text-center dark:text-secondary-50">{index + 1}</td>
                                <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{shortenText(project.title, 30)}</td>
                                <td className="p-4 text-gray-600 text-center dark:text-secondary-50">{project.category.title}</td>
                                <td className="p-4 text-gray-800 text-center dark:text-secondary-50">{toFarsiNumber(project.budget)}</td>
                                <td className="p-4 text-gray-600 text-center dark:text-secondary-50">{toLocalDateShort(project.deadline)}</td>
                                <td className="p-4 text-center">
                                    <div className="flex flex-wrap justify-center gap-1.5">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full dark:text-secondary-50 bg-primary-100/50 px-2.5 py-0.5 text-xs text-primary-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center justify-center gap-2">
                                        <span className="text-gray-700 dark:text-secondary-50 text-sm">{project.freelancer ? project.freelancer.name : "-"}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-center">
                                    <span
                                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium`}
                                    >
                                        <StatusToggle project={project} />
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center justify-center gap-2 text-primary-800">
                                        <>
                                            <button onClick={(e) => { e.stopPropagation(); setEditProjectId(project._id) }} className="cursor-pointer">
                                                <CiEdit size={22} />
                                            </button>
                                            <Modal
                                                open={editProjectId == project._id}
                                                title={`ویرایش ${project.title}`}
                                                close={() => { setEditProjectId(null) }}>
                                                <CreateProjectForm projectToEdit={project} close={() => { setEditProjectId(null) }} />
                                            </Modal>
                                        </>
                                        <>
                                            <button onClick={(e) => { e.stopPropagation(); setDeleteProjectId(project._id) }} className="cursor-pointer text-error">
                                                <IoTrashOutline size={20} />
                                            </button>
                                            <Modal
                                                open={deleteProjectId == project._id}
                                                title={`حذف ${project.title}`}
                                                close={() => { setDeleteProjectId(null) }}>
                                                <ConfirmDelete
                                                    title={project.title}
                                                    onConfirm={() => {
                                                        mutateAsync(project._id, {
                                                            onSuccess: () => {
                                                                setDeleteProjectId(null)
                                                            }
                                                        })
                                                    }}
                                                    onClose={() => { setDeleteProjectId(null) }}
                                                />
                                            </Modal>
                                        </>
                                    </div>
                                </td>
                                <td className="">
                                    <Link to={project._id}>
                                        <IoEye className="w-5 h-5 mx-auto text-primary-800" />
                                    </Link>
                                </td>
                            </Table.RowBody>
                        ))}
                    </Table.Body>
                </Table>
            }
        </>
    );

}

export default ProjectsTable;
