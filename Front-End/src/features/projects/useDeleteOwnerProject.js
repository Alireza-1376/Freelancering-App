import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteOwnerProject } from "../../services/projectsServices";
import toast from "react-hot-toast";

export default function useDeleteOwnerProject() {
    const queryClient = useQueryClient();
    const { mutateAsync, isPending } = useMutation({
        mutationFn: deleteOwnerProject,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['owner-projects'] })
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response.data.message)
        }
    })

    return { mutateAsync, isPending }
}