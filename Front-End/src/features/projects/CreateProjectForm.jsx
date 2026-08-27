import { Form, Formik } from "formik";
import Input from "../../ui/Input";
import InputError from "../../ui/InputError";
import * as Yup from 'yup';
import SelectCategory from "./SelectCategory";
import ProjectTags from "../../ui/ProjectTags";
import DatePick from "../../ui/DatePicker";

function CreateProjectForm() {
    const initialValues = {
        title: "",
        description: "",
        budget: "",
        category: "",
        tags: [],
        deadline: "",
    }
    const validationSchema = Yup.object({
        title: Yup.string().required("لطفا عنوان پروژه را وارد کنید").min(3, "حداقل 3 کاراکتر را وارد کنید"),
        description: Yup.string().required("لطفا توضیحات پروژه را وارد کنید").min(5, "حداقل 5 کاراکتر را وارد کنید"),
        budget: Yup.string().required("لطفا بودجه پیشنهادی را وارد کنید"),
        category: Yup.string().required("لطفا دسته بندی را وارد کنید"),
        tags: Yup.array().min(1, "حداقل یک تگ را وارد کنید").required("اجباری"),
        deadline: Yup.string().required("لطفا ددلاین را انتخاب کنید")
    })
    const onSubmit = (values) => {
        console.log(values)
    }

    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={initialValues}
            validationSchema={validationSchema}
        >
            {formik => {
                return (
                    <Form className="space-y-4">
                        <div>
                            <Input
                                name="title"
                                title={
                                    <>
                                        عنوان <span className="text-red-500">*</span>
                                    </>
                                }
                                id="title"
                                type="text"
                                customStyle="text-sm"
                            />
                            <InputError name="title" />
                        </div>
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
                                customStyle="text-sm"
                            />
                            <InputError name="description" />
                        </div>
                        <div>
                            <Input
                                name="budget"
                                title={
                                    <>
                                        بودجه <span className="text-red-500">*</span>
                                    </>
                                }
                                id="title"
                                type="text"
                                customStyle="text-sm" />
                            <InputError name="budget" />
                        </div>
                        <div>
                            <SelectCategory
                                title={
                                    <>
                                        دسته بندی <span className="text-red-500">*</span>
                                    </>
                                }
                                formik={formik}
                                name="category"
                            />
                            <InputError name="category" />
                        </div>
                        <div>
                            <ProjectTags formik={formik} />
                            <InputError name="tags" />
                        </div>
                        <div>
                            <DatePick formik={formik}/>
                            <InputError name="deadline" />
                        </div>
                        <div>
                            <button type="submit" className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>
                        </div>
                    </Form>
                )
            }}
        </Formik>
    )
}

export default CreateProjectForm;