import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProject } from "../../services/projectsServices";
import toast from "react-hot-toast";

export default function useEditProject() {
    const queryClient = useQueryClient();
    const { isPending: isEditPending, mutate: editMutate } = useMutation({
        mutationFn: editProject,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['owner-projects'] })
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response.data.message)
        }
    })

    return { isEditPending, editMutate }
}