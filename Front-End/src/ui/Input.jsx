import { Field } from "formik";

function Input({ name, type, title, id, onChange, customStyle }) {
    return (
        <div className="space-y-2 mb-1 dark:text-secondary-50">
            <label className={`${customStyle} block`} htmlFor={id}>{title}</label>
            <Field name={name} id={id} type={type} className="bg-white dark:bg-secondary-700 w-full border border-gray-200 p-2 rounded-xl outline-0 focus:shadow-lg focus:shadow-primary-200 transition-all duration-300" />
        </div>
    )
}

export default Input;