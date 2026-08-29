import { BsArrowRight } from "react-icons/bs";
import useMoveBack from "../../hooks/useMoveBack";
function ProjectHeader({ project }) {
    const back = useMoveBack();
    return (
        <div className="flex items-center gap-2 pt-2">
            <BsArrowRight size={20} className="font-Vazir-Bold cursor-pointer" onClick={back} />
            <h2 className="font-Vazir-Bold text-secondary-700">لیست درخواست های {project && project.title}</h2>
        </div>
    )
}

export default ProjectHeader;