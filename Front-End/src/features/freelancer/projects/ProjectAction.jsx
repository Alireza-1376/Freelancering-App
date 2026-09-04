import { FaFileAlt } from "react-icons/fa";
import Modal from "../../../ui/Modal";
import CreateProposal from "./CreateProposal";
import { useState } from "react";

function ProjectAction({ project }) {
    const [open, setOpen] = useState(false)
    return (
        <div>
            <button onClick={(e) => { e.stopPropagation(); setOpen(true) }} className="cursor-pointer p-1">
                <FaFileAlt size={20} className="text-primary-700" />
            </button>
            <Modal
                open={open}
                close={() => { setOpen(false) }}
                title={`درخواست انجام پروژه ${project.title}`}
            >
                <CreateProposal projectId={project._id} close={() => { setOpen(false) }} />
            </Modal>
        </div>
    )
}

export default ProjectAction