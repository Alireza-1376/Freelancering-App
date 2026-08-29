import { ErrorMessage } from "formik"

function InputError({ name }) {
    return (
        <ErrorMessage name={name}>
            {error => {
                return <p className="text-sm text-error text-start">{error}</p>
            }}
        </ErrorMessage>
    )
}

export default InputError;