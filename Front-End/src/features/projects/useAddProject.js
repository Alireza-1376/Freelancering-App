import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProject } from "../../services/projectsServices";
import toast from "react-hot-toast";

export default function useAddProject() {
    const queryClient = useQueryClient();
    const { isPending, mutate } = useMutation({
        mutationFn: addProject,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['owner-projects'] })
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response.data.message)
        }
    })

    return { isPending, mutate }
}