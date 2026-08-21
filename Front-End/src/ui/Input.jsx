function Input({ value, onChange, type, title, id }) {
    return (
        <div className="space-y-2">
            <label className="block" htmlFor={id}>{title}</label>
            <input id={id} value={value} onChange={onChange} type={type} className="bg-white w-full border border-gray-200 p-2 rounded-xl outline-0 focus:shadow-lg focus:shadow-primary-200 transition-all duration-300" />
        </div>
    )
}

export default Input;