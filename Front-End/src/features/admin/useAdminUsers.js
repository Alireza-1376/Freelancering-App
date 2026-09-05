import { useQuery } from "@tanstack/react-query"
import { getUsers } from "../../services/authServices"

export default function useAdminUsers() {
    const { data, isLoading } = useQuery({
        queryKey: ["users"],
        queryFn: getUsers
    })

    return { data, isLoading }
}