import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../services/projectsServices";
import { useLocation } from "react-router-dom";

export default function useProjects() {
    const location = useLocation();
    const params = Object.fromEntries(new URLSearchParams(location.search));

    const { data, isLoading } = useQuery({
        queryKey: ["projects", params],
        queryFn: () => getProjects(location.search)
    })

    return { data, isLoading }
}