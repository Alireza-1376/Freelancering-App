import { useQuery } from "@tanstack/react-query";
import { getOwnerProjects } from "../../services/projectsServices";

export default function useOwnerProjects() {
    const { isLoading, data  } = useQuery({
        queryKey: ["owner-projects"],
        queryFn: getOwnerProjects,
        retry: false,
    })

    return { isLoading, data }
}