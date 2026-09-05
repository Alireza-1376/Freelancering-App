import Input from "../../ui/Input";
import InputError from "../../ui/InputError";
import Loading from "../../ui/Loading";
import { Form, Formik } from "formik";
import * as Yup from 'yup';

function SendOtpForm({ getOtpHandler, isPending }) {
    const initialValues = {
        phoneNumber: ""
    }
    const onSubmit = (values) => {
        getOtpHandler(values)
    }
    const validationSchema = Yup.object({
        phoneNumber: Yup.string().required("لطفا شماره موبایل خود را وارد کنید").matches(/^09\d{9}$/, "شماره موبایل معتبر نیست")
    })

    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={initialValues}
            validationSchema={validationSchema}
        >
            <div className=" sm:max-w-md mx-auto pt-10 px-4 sm:px-0">
                <div>
                    <h2 className="text-2xl text-secondary-700 font-Vazir-Bold text-center mb-4">ورود</h2>
                </div>
                <Form className="space-y-6">
                    <div className="mb-4">
                        <Input name="phoneNumber" type="text" title="شماره موبایل" id="phoneNumber" />
                        <InputError name="phoneNumber" />
                    </div>
                    {isPending ? <Loading width={60} height={60} /> :
                        <button type="submit" className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">ارسال کد تایید</button>
                    }
                </Form>
            </div>
        </Formik>

    )
}

export default SendOtpForm;