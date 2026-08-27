function SelectCategory({ title, name, formik }) {
    return (
        <div className="space-y-2 mb-1">
            <label className="block text-sm">{title}</label>
            <select className="w-full cursor-pointer border border-gray-200 p-2 rounded-xl" name={name} onChange={(e) => { formik.setFieldValue(name, e.target.value) }}>
                <option value=""></option>
                <option value="1">1</option>
                <option value="2">2</option>
            </select>
        </div>
    )
}

export default SelectCategory