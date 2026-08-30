import { useState } from "react";
import Input from "../../ui/Input";
import { useMutation } from "@tanstack/react-query";
import { completeProfile } from "../../services/authServices";
import toast from "react-hot-toast";
import Loading from "../../ui/Loading";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import InputError from "../../ui/InputError";

function CompleteProfile() {
    const navigate = useNavigate();
    const { mutateAsync, isPending } = useMutation({
        mutationFn: completeProfile
    });

    const onSubmit = async (values) => {
        try {
            const response = await mutateAsync(values)
            toast.success(response.data.data.message)
            if (response.data.data.user.status != 2) {
                navigate("/")
                toast("اطلاعات شما در انتظار تاییداست", {
                    icon: '👏',
                });
                return
            }
            if (response.data.data.user.role == "OWNER") {
                navigate("/owner")
            }
            if (response.data.data.user.role == "FREELANCER") {
                navigate("/freelancer")
            }
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    const initialValues = {
        name: "",
        email: "",
        role: ""
    }

    const validationSchema = Yup.object({
        name: Yup.string().required("لطفا نام و نام خانوادگی خود را وارد کنید").min(3, "حداقل ۳ کاراکتر را وارد کنید"),
        email: Yup.string().required("لطفا ایمیل خود را وارد کنید").email("ایمیل وارد شده نامعتبر است"),
        role: Yup.string().required("لطفا نقش خود را انتخاب کنید")
    })


    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={initialValues}
            validationSchema={validationSchema}
        >
            {formik => {
                return <div className="w-full sm:max-w-md mx-auto pt-10 px-4 sm:px-0">
                    <div>
                        <h2 className="text-2xl text-secondary-700 font-Vazir-Bold text-center mb-4">تکمیل اطلاعات</h2>
                    </div>
                    <Form className="space-y-6">
                        <div>
                            <Input name="name" type="text" title="نام و نام خانوادگی" id="name" />
                            <InputError name="name" />
                        </div>
                        <div>
                            <Input name="email" type="email" title="ایمیل" id="email" />
                            <InputError name="email" />
                        </div>
                        <>
                            <div className="flex justify-center gap-8 mt-4 mb-2">
                                <div className="flex items-center gap-2">
                                    <input value="OWNER" onChange={(e) => { formik.setFieldValue("role", e.target.value) }} className="cursor-pointer w-4.5 h-4.5" type="radio" id="OWNER" name="role" />
                                    <label htmlFor="OWNER" className="cursor-pointer dark:text-secondary-50">کارفرما</label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input value="FREELANCER" onChange={(e) => { formik.setFieldValue("role", e.target.value) }} className="cursor-pointer w-4.5 h-4.5" type="radio" id="FREELANCER" name="role" />
                                    <label htmlFor="FREELANCER" className="cursor-pointer dark:text-secondary-50">فریلنسر</label>
                                </div>
                            </div>
                            <InputError name="role" />
                        </>
                        {isPending ? <Loading width={60} height={60} /> :
                            <button type="submit" className="bg-primary-700 mt-2 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">ثبت اطلاعات</button>
                        }
                    </Form>
                </div>
            }}
        </Formik>
    )
}

export default CompleteProfile;