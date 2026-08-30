import { BsArrowRight } from "react-icons/bs";
import useMoveBack from "../../hooks/useMoveBack";
function ProjectHeader({ project }) {
    const back = useMoveBack();
    return (
        <div className="flex items-center gap-2 pt-2 dark:text-secondary-50">
            <BsArrowRight size={20} className="font-Vazir-Bold cursor-pointer" onClick={back} />
            <h2 className="font-Vazir-Bold text-secondary-700 dark:text-secondary-50">لیست درخواست های {project && project.title}</h2>
        </div>
    )
}

export default ProjectHeader;