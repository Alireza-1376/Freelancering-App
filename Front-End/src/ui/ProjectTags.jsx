import { useState } from "react";
import { IoClose } from "react-icons/io5";

function ProjectTags({ formik }) {
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e) => {
        if (e.key == "Enter") {
            e.preventDefault();
            const newTags = [...formik.values.tags, inputValue.trim()]
            formik.setFieldValue("tags", newTags)
            setInputValue("")
        }
    }
    const handleDelete = (e, index) => {
        e.stopPropagation();
        const filterTags = formik.values.tags.filter((tag, i) => {
            return i != index
        })
        formik.setFieldValue("tags", filterTags)
    }

    return (
        <div className="flex flex-col gap-2 ">
            <label className={`block text-sm dark:text-secondary-50`} htmlFor="tags">تگ <span className="text-error ">*</span></label>
            <input value={inputValue} name="tags" type="text" id="tags" onKeyDown={handleKeyDown} onChange={(e) => { setInputValue(e.target.value) }} className="bg-white dark:bg-inherit dark:text-secondary-50 w-full border border-gray-200 p-2 rounded-xl outline-0 focus:shadow-lg focus:shadow-primary-200 transition-all duration-300" />
            <div className="flex items-center gap-1 w-full flex-wrap">
                {formik.values.tags.map((tag, index) => {
                    return (
                        <p key={index + 1} className="flex items-center justify-center gap-1 text-sm bg-primary-100 px-1 py-0.5 rounded-full">
                            <IoClose className="cursor-pointer" onClick={(e) => { handleDelete(e, index) }} />
                            <span>{tag}</span>
                        </p>
                    )
                })}
            </div>
        </div>
    )
}

export default ProjectTags;