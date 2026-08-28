import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { toggleStatus } from "../../services/projectsServices";

export default function useToggleStatus() {
    const queryClient = useQueryClient();
    const { isPending: isTogglePending, mutate: toggleMutate } = useMutation({
        mutationFn: toggleStatus,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['owner-projects'] })
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response.data.message)
        }
    })

    return { isTogglePending, toggleMutate }
}