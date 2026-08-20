import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import OTPInput from "react-otp-input";
import { checkOtp } from "../../services/authServices";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function CheckOtp({ phoneNumber }) {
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
            if (response.data.data.user.isActive) {
                if (response.data.data.user.role == "OWNER") {
                    navigate("/owner")
                }
                if (response.data.data.user.role == "FREELANCER") {
                    navigate("/freelancer")
                }
            } else {
                navigate("/complete-profile")
            }
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    return (
        <div className="w-full sm:max-w-md mx-auto pt-10 px-4 sm:px-0">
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
                <button className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">تایید</button>
            </form>
        </div>
    )
}

export default CheckOtp;