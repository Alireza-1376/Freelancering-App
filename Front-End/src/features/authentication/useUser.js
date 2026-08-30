import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../services/authServices";

export default function useUser() {
    const { isLoading, data } = useQuery({
        queryKey: ["get-user"],
        queryFn: getUser,
        retry: false,
    })

    const { user } = data || {};

    return { isLoading, user }
}