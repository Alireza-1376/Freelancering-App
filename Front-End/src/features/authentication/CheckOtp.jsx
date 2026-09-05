import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import OTPInput from "react-otp-input";
import { checkOtp } from "../../services/authServices";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { FaRegEdit } from "react-icons/fa";
import Loading from "../../ui/Loading";



function CheckOtp({ phoneNumber, setStep, getOtpHandler, otpData, time, setTime }) {
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();

    const { isPending, error, data, mutateAsync } = useMutation({
        mutationFn: checkOtp
    })
    const checkOtpHandler = async (e) => {
        e.preventDefault();
        try {
            const response = await mutateAsync({ phoneNumber, otp })
            toast.success(response.data.data.message)
            if (!response.data.data.user.isActive) return navigate("/complete-profile")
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
            if (response.data.data.user.role == "ADMIN") {
                navigate("/admin")
            }
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    useEffect(() => {
        const timer = setInterval(() => {
            time > 0 && setTime(t => t - 1)
        }, 1000)

        return () => {
            clearInterval(timer)
        }
    }, [time])

    return (
        <div className="w-full space-y-4 sm:max-w-md mx-auto pt-10 px-4 sm:px-0 dark:text-secondary-50">
            <div>
                <HiArrowRight onClick={() => { setStep(1) }} className="text-secondary-600 dark:text-secondary-50 cursor-pointer" size={24} />
            </div>
            <div>
                {otpData && <div className="flex items-center gap-2">
                    <p className="">{otpData.data.data.message}</p>
                    <span>
                        <FaRegEdit onClick={() => { setStep(1) }} className="text-primary-500 cursor-pointer" size={20} />
                    </span>
                </div>}
            </div>
            <div className="">
                {time > 0 ? <p className="text-secondary-600 dark:text-secondary-50">{time} ثانیه تا ارسال مجدد کد تایید</p> : <burron onClick={getOtpHandler} className="text-secondary-600 cursor-pointer">ارسال مجدد کد تایید</burron>}
            </div>
            <form className="space-y-6" onSubmit={checkOtpHandler}>
                <div className="space-y-6">
                    <label className="block" htmlFor="phonenumber">کد تایید را وارد کنید</label>
                    <OTPInput
                        value={otp}
                        onChange={setOtp}
                        numInputs={6}
                        renderSeparator={<span>-</span>}
                        renderInput={(props) => <input type="number" {...props} />}
                        containerStyle="flex flex-row-reverse items-center justify-center gap-2"
                        inputStyle={{
                            border: "1px solid #b7c5ff",
                            padding: "0.5rem 0.2rem",
                            width: "2.5rem",
                            borderRadius: "8px",
                            outline: "none"
                        }}
                    />
                </div>
                {isPending ? <Loading width={60} height={60} /> :
                    <button className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>
                }
            </form>
        </div >
    )
}

export default CheckOtp;