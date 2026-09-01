import { Form, Formik } from "formik"
import Input from "../../../ui/Input"
import InputError from "../../../ui/InputError"
import Loading from "../../../ui/Loading"
import * as Yup from 'yup';

function CreateProposal({projectId}) {
    console.log(projectId)
    const initialValues = {}
    const validationSchema = Yup.object({})
    const onSubmit = (values) => {
        console.log(values)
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
                        {0 ? <Loading width={50} height={20} /> : <button type="submit" className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>}
                    </div>
                </Form>
            </div>
        </Formik>
    )
}

export default CreateProposal