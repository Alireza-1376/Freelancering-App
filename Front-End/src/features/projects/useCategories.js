import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../../services/categoryService";

export default function useCategories() {
    const { data, isLoading } = useQuery({
        queryKey: ["categories"],
        queryFn: getCategories
    })


    return { data, isLoading }
}