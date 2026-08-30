import DatePickerModule from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import { useState } from "react";
const DatePicker = DatePickerModule.default;

function DatePick({ formik, editId }) {
    const [date, setDate] = useState(new Date())
    const handleChange = (value) => {
        setDate(value)
        const jsDate = value?.toDate().toISOString();
        formik.setFieldValue("deadline", jsDate)
    };

    return (
        <div className="flex flex-col gap-1 mb-1">
            <label className="block text-sm dark:text-secondary-50">ددلاین <span className="text-error">*</span></label>
            <DatePicker
                inputClass="w-full outline-0 border border-secondary-200 p-2 rounded-xl dark:text-secondary-50"
                value={editId ? new Date(formik.values.deadline) : date}
                onChange={handleChange}
                calendar={persian}
                locale={persian_fa}
            />
        </div>
    );
}

export default DatePick;