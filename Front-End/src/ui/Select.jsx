function Select({ title, name, formik, data, defaultOption }) {

    return (
        <div className="space-y-2 mb-1 w-full">
            <label className="block text-sm dark:text-secondary-50 text-start">{title}</label>
            <select value={formik.values[name]} className="w-full cursor-pointer dark:bg-secondary-800 dark:text-secondary-50 border border-gray-200 p-2 rounded-xl" name={name} onChange={(e) => { formik.setFieldValue(name, e.target.value) }}>
                <option value="">{defaultOption}</option>
                {data.map((item) => {
                    return <option key={item._id} value={item._id}>{item.title}</option>
                })}
            </select>
        </div>
    )
}

export default Select