import { Form, Formik } from "formik";
import Input from "../../ui/Input";
import InputError from "../../ui/InputError";
import * as Yup from 'yup';
import ProjectTags from "../../ui/ProjectTags";
import DatePick from "../../ui/DatePicker";
import useCategories from "./useCategories";
import useAddProject from "./useAddProject";
import Loading from "../../ui/Loading";
import { useEffect, useState } from "react";
import useEditProject from "./useEditProject";
import Select from "../../ui/Select";

function CreateProjectForm({ close, projectToEdit }) {
    const { data, isLoading } = useCategories()
    const { isPending, mutate } = useAddProject()
    const { isEditPending, editMutate } = useEditProject()
    const [reInitialValue, setReInitialValues] = useState(null)
    const editId = projectToEdit && projectToEdit._id;

    useEffect(() => {
        if (projectToEdit) {
            const data = {
                title: projectToEdit.title,
                description: projectToEdit.description,
                budget: projectToEdit.budget,
                category: projectToEdit.category._id,
                tags: projectToEdit.tags,
                deadline: projectToEdit.deadline,
            }
            setReInitialValues(data)
        }
    }, [])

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
    })


    const onSubmit = (values, props) => {
        if (editId) {
            editMutate({ id: editId, data: values }, {
                onSuccess: () => {
                    close()
                    props.resetForm()
                }
            })
        } else {
            mutate(values, {
                onSuccess: () => {
                    close()
                    props.resetForm()
                }
            })
        }
    }

    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={reInitialValue || initialValues}
            validationSchema={validationSchema}
            enableReinitialize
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
                            <Select
                                title={
                                    <>
                                        دسته بندی <span className="text-red-500">*</span>
                                    </>
                                }
                                formik={formik}
                                name="category"
                                data={data ? data.data.categories : []}
                                defaultOption="انتخاب دسته بندی"
                            />
                            <InputError name="category" />
                        </div>
                        <div>
                            <ProjectTags formik={formik} />
                        </div>
                        <div>
                            <DatePick formik={formik} editId={editId} />
                        </div>
                        <div>
                            {isPending || isEditPending ? <Loading width={50} height={20} /> : <button type="submit" className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>}
                        </div>
                    </Form>
                )
            }}
        </Formik>
    )
}

export default CreateProjectForm;