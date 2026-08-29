import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getSingleProject } from "../../services/projectsServices";

export default function useGetProject() {
    const { id } = useParams();

    const { data: project, isLoading } = useQuery({
        queryKey: ["project", id],
        queryFn: () => getSingleProject(id),
        retry:false
    })

    return { project, isLoading }
}