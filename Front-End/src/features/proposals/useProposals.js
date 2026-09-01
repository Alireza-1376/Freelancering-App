import { useQuery } from "@tanstack/react-query";
import { getProposals } from "../../services/proposalsServices"
export default function useProposals() {
    const { data, isLoading } = useQuery({
        queryKey: ["proposals"],
        queryFn: getProposals
    })

    return { data, isLoading }
}