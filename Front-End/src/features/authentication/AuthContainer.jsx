import { useState } from "react";
import SendOtpForm from "./SendOtpForm";
import CheckOtp from "./CheckOtp";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getOtp } from "../../services/authServices";
import useUser from "./useUser";
import { useNavigate } from "react-router-dom";

const TIMER = 90;

function AuthContainer() {
    const [step, setStep] = useState(1);
    const [time, setTime] = useState(TIMER);
    const navigate = useNavigate();
    const { user } = useUser();

    if (user) {
        if (user.role == "ADMIN") {
            navigate("/admin")
        }
        if (user.role == "FREELANCER") {
            navigate("/freelancer")
        }
        if (user.role == "OWNER") {
            navigate("/owner")
        }
    }

    const { isPending, error, data, mutateAsync } = useMutation({
        mutationFn: getOtp
    })

    const getOtpHandler = async (phoneNumber) => {
        try {
            const response = await mutateAsync(phoneNumber)
            setStep(2)
            setTime(TIMER)
            toast.success(response.data.data.message)
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
        }
    }



    function renderSteps(step) {
        switch (step) {
            case 1: return <SendOtpForm getOtpHandler={getOtpHandler} isPending={isPending} />
            case 2: return <CheckOtp phoneNumber={data.data.data.phoneNumber} setStep={setStep} getOtpHandler={getOtpHandler} otpData={data} time={time} setTime={setTime} />
            default: return null
        }
    }
    return (
        <div>{renderSteps(step)}</div>
    )
}

export default AuthContainer;