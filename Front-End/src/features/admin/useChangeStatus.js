import { useMutation } from "@tanstack/react-query"
import { changeUsersStatus } from "../../services/authServices"
import toast from "react-hot-toast"

export default function useChangeUsersStatus() {
    const { isPending, mutateAsync } = useMutation({
        mutationFn: changeUsersStatus,
        onSuccess: (data) => {
            toast.success(data.data.message)
        },
        onError: (err) => {
            toast.error(err.response?.data.message)
        }
    })

    return { isPending, mutateAsync }
}