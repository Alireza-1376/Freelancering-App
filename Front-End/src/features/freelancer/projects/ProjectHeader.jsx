import FilterButtons from "../../../ui/FilterButtons";
import FilterDropDown from "../../../ui/FilterDropDown";
import useCategories from "../../projects/useCategories";

function ProjectHeader() {
    const { isLoading, data } = useCategories();
    const { categories } = data ? data.data : [];

    const filterCategory = categories?.map((c) => {
        return { label: c.title, value: c.englishTitle }
    })
    const sortOptions = [
        {
            label: "جدید ترین",
            value: "latest"
        },
        {
            label: "قدیمی ترین",
            value: "earliest"
        }
    ]

    const statusOptions = [
        {
            label: "همه",
            value: "ALL"
        },
        {
            label: "باز",
            value: "OPEN"
        },
        {
            label: "بسته",
            value: "CLOSED"
        }
    ]

    return (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-Vazir-Bold">لیست پروژه ها</h2>
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2">
                <FilterButtons options={statusOptions} filterValue="status" />
                <FilterDropDown filterValue="sort" options={sortOptions} title="مرتب سازی" />
                <FilterDropDown filterValue="category" options={filterCategory} title="انتخاب دسته بندی" />
            </div>
        </div>
    )
}

export default ProjectHeader;