import { useState } from "react";
import Modal from "../../../ui/Modal";
import Table from "../../../ui/Table"
import shortenText from "../../../utils/shortenText"
import toFarsiNumber from "../../../utils/toFarsiNumber"
import toLocalDateShort from "../../../utils/toLocalDateShort"
import { FaFileAlt } from "react-icons/fa";
import CreateProposal from "./CreateProposal";
import ProjectAction from "./ProjectAction";

const projectStatus = {
    OPEN: {
        label: "باز",
        color: "bg-success"
    },
    CLOSED: {
        label: "بسته",
        color: "bg-error"
    }
}

function ProjectTable({ projects }) {
    

    return (
        <Table>
            <Table.Header>
                <Table.RowHead>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">#</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">عنوان پروژه</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">بودجه</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">ددلاین</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">وضعیت</th>
                    <th className="p-4 font-medium text-center dark:text-secondary-50">عملیات</th>
                </Table.RowHead>
            </Table.Header>
            <Table.Body>
                {projects && projects.map((project, index) => (
                    <Table.RowBody key={project._id}>
                        <td className="p-4 text-gray-400 text-center dark:text-secondary-50">{index + 1}</td>
                        <td className="p-4 font-medium text-gray-800 text-center dark:text-secondary-50">{shortenText(project.title, 30)}</td>
                        <td className="p-4 flex items-center gap-1 justify-center text-gray-600 text-center dark:text-secondary-50">
                            <span>
                                {toFarsiNumber(project.budget)}
                            </span>
                            <span>روز</span>
                        </td>
                        <td className="p-4 text-gray-800 text-center dark:text-secondary-50">{toLocalDateShort(project.deadline)}</td>
                        <td className="p-4 text-center dark:text-secondary-50 dark:text-secondary-50">
                            <span className={`text-secondary-50 px-2 rounded-full ${projectStatus[project.status].color}`}>{projectStatus[project.status].label}</span>
                        </td>
                        <td className="p-4 flex justify-center text-center dark:text-secondary-50 dark:text-secondary-50">
                            <ProjectAction project={project}/>
                        </td>
                    </Table.RowBody>
                ))}
            </Table.Body>
        </Table>
    )
}

export default ProjectTable