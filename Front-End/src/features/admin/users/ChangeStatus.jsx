import { useState } from "react";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import { useQueryClient } from "@tanstack/react-query";
import Modal from "../../../ui/Modal";
import Select from "../../../ui/Select";
import InputError from "../../../ui/InputError";
import Loading from "../../../ui/Loading";
import useChangeUsersStatus from "../useChangeStatus";

const STATUS = [
    {
        title: "رد شده",
        _id: 0
    },
    {
        title: "در انتظار تایید",
        _id: 1
    },
    {
        title: "تایید شده",
        _id: 2
    }
]

function ChangeStatus({ userId }) {
    const queryClient = useQueryClient();
    const [open, setOpen] = useState(false);
    const { isPending, mutateAsync } = useChangeUsersStatus()
    const initialValues = {
        status: ""
    }
    const validationSchema = Yup.object({
        status: Yup.string().required("لطفا وضعیت درخواست را مشخص کنید")
    })

    const onSubmit = (data) => {
        const newData = {
            ...data,
            status: Number(data.status)
        };
        mutateAsync({ userId: userId, data: newData }, {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ["users"] })
                setOpen(false)
            }
        })
    }

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            {formik => {
                return (
                    <div>
                        <button onClick={(e) => { e.stopPropagation(); setOpen(true) }} className="cursor-pointer p-2">
                            تغییر وضعیت
                        </button>
                        <Modal
                            close={() => { setOpen(false) }}
                            title="تغییر وضعیت درخواست"
                            open={open}
                        >
                            <Form>
                                <Select
                                    title={
                                        <>
                                            تغییر وضعیت <span className="text-red-500">*</span>
                                        </>
                                    }
                                    formik={formik}
                                    name="status"
                                    data={STATUS}
                                    defaultOption="انتخاب وضعیت"
                                />
                                <InputError name="status" />
                                {isPending ? <div className="mt-4"><Loading width={50} height={40} /></div> : <button type="submit" className="bg-primary-700 mt-4 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>}
                            </Form>
                        </Modal>
                    </div>
                )
            }}

        </Formik>
    )
}

export default ChangeStatus;