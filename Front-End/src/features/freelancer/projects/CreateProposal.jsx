import { Form, Formik } from "formik"
import Input from "../../../ui/Input"
import InputError from "../../../ui/InputError"
import Loading from "../../../ui/Loading"
import * as Yup from 'yup';
import useAddProposal from "../../proposals/useAddProposal";

function CreateProposal({ projectId, close }) {
    const { isPending, mutateAsync } = useAddProposal();
    console.log(projectId)

    const initialValues = {
        duration: "",
        description: "",
        price: "",
        projectId: projectId
    }

    const validationSchema = Yup.object({
        duration: Yup.string().required("مدت زمان ضروری است"),
        description: Yup.string().required("توضیحات ضروری است").min(10, "حداقل 10 کاراکتر را وارد کنید"),
        price: Yup.string().required("قیمت ضروری است"),
    })

    const onSubmit = (values) => {
        const changeTypeValues = { ...values, duration: Number(values.duration), price: Number(values.price) }
        mutateAsync(changeTypeValues, {
            onSuccess: () => {
                close()
            }
        })
    }


    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            <div>
                <Form className="space-y-4">
                    <div>
                        <Input
                            name="description"
                            title={
                                <>
                                    توضیحات <span className="text-red-500">*</span>
                                </>
                            }
                            id="description"
                            type="text"
                            customStyle="text-sm text-start"
                        />
                        <InputError name="description" />
                    </div>
                    <div>
                        <Input
                            name="price"
                            title={
                                <>
                                    قیمت <span className="text-red-500">*</span>
                                </>
                            }
                            id="price"
                            type="text"
                            customStyle="text-sm text-start"
                        />
                        <InputError name="price" />
                    </div>
                    <div>
                        <Input
                            name="duration"
                            title={
                                <>
                                    مدت زمان <span className="text-red-500">*</span>
                                </>
                            }
                            id="duration"
                            type="text"
                            customStyle="text-sm text-start"
                        />
                        <InputError name="duration" />
                    </div>
                    <div>
                        {isPending ? <Loading width={50} height={20} /> : <button type="submit" className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>}
                    </div>
                </Form>
            </div>
        </Formik>
    )
}

export default CreateProposal