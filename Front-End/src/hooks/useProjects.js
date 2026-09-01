import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../services/projectsServices";

export default function useProjects() {
    const { data, isLoading } = useQuery({
        queryKey: ["projects"],
        queryFn: getProjects
    })

    return { data, isLoading }
}