import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addProposal } from "../../services/proposalsServices"
import toast from "react-hot-toast"

export default function useAddProposal() {
    const queryClient = useQueryClient();
    const { isPending, mutateAsync } = useMutation({
        mutationFn: addProposal,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['proposals'] })
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response.data.message)
        }
    })

    return { isPending, mutateAsync }
}