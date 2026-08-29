import { useMutation } from "@tanstack/react-query";
import changeProposalStatus from "../../services/proposalsServices";
import toast from "react-hot-toast";

export default function useChangeProposalStatus() {
    const { isPending, mutateAsync } = useMutation({
        mutationFn: changeProposalStatus,
        onSuccess: (data) => {
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response.data.message)
        }
    })

    return { isPending, mutateAsync }
}