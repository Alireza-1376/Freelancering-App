import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { getOtp } from "../../services/authServices";
import toast from "react-hot-toast";
import Loading from "../../ui/Loading";

function SendOtpForm({ setStep, phoneNumber, setPhonenumber }) {
    const { isPending, error, data, mutateAsync } = useMutation({
        mutationFn: getOtp
    })

    const getOtpHandler = async (e) => {
        e.preventDefault()
        try {
            const response = await mutateAsync({ phoneNumber })
            setStep(2)
            toast.success(response.data.data.message)
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
        }
    }
    
    return (
        <div className="w-full sm:max-w-md mx-auto pt-10 px-4 sm:px-0">
            <form className="space-y-6" onSubmit={getOtpHandler}>
                <div className="space-y-6">
                    <label className="block" htmlFor="phonenumber">شماره موبایل</label>
                    <input value={phoneNumber} onChange={(e) => { setPhonenumber(e.target.value) }} type="text" className="bg-white w-full border border-gray-200 p-2 rounded-xl outline-0 focus:shadow-lg focus:shadow-primary-200 transition-all duration-300" />
                </div>
                {isPending ? <Loading width={60} height={60} /> :
                    <button className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">ارسال کد تایید</button>
                }
            </form>
        </div>
    )
}

export default SendOtpForm;