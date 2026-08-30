import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../../services/authServices";
import { useNavigate } from "react-router-dom";

export default function useLogout() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { isPending, mutateAsync } = useMutation({
        mutationFn: logout,
        onSuccess: () => {
            queryClient.removeQueries();
            navigate("/auth", { replace: true })
        }
    })

    return { isPending, mutateAsync }
}