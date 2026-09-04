import { useSearchParams } from "react-router-dom";

function FilterButtons({ options, filterValue }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const status = searchParams.get(filterValue) || options[0].value;

    function handleChange(value) {
        searchParams.set(filterValue, value)
        setSearchParams(searchParams)
    }

    return (
        <div className="flex items-center gap-2">
            <p>وضعیت</p>
            <div className="flex items-center w-[90%] sm:w-40 gap-x-2 bg-white dark:bg-secondary-800 shadow rounded-md p-1">
                {options.map((item) => {
                    const isActive = item.value==status ;
                    return <button
                        type="button"
                        className={`cursor-pointer text-sm flex-1 ${isActive ? "bg-primary-800 text-white rounded-md p-1.5" : ""}`}
                        key={item.value}
                        value={status}
                        onClick={() => { handleChange(item.value) }}
                    >
                        {item.label}
                    </button>
                })}
            </div>
        </div>
    )
}

export default FilterButtons