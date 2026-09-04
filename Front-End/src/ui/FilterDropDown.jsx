import { useSearchParams } from "react-router-dom";

function FilterDropDown({ options, filterValue, title }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const value = searchParams.get(filterValue) || "";

    function handleChange(e) {
        if (e.target.value == "") {
            searchParams.delete(filterValue)
        } else {
            searchParams.set(filterValue, e.target.value)
        }
        setSearchParams(searchParams)
    }


    return (
        <select value={value} onChange={handleChange} className="cursor-pointer bg-white dark:bg-secondary-800 dark:border-0 outline-0 p-1 border border-secondary-200 rounded-md">
            <option value="">{title}</option>
            {options && options.map((item) => {
                return <option key={item.value} value={item.value}>{item.label}</option>
            })}
        </select>
    )
}

export default FilterDropDown;