import { useState } from "react";
import SendOtpForm from "./SendOtpForm";
import CheckOtp from "./CheckOtp";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getOtp } from "../../services/authServices";

const TIMER = 90;

function AuthContainer() {
    const [phoneNumber, setPhonenumber] = useState("");
    const [step, setStep] = useState(1);
    const [time, setTime] = useState(TIMER);

    const { isPending, error, data, mutateAsync } = useMutation({
        mutationFn: getOtp
    })

    const getOtpHandler = async (e) => {
        e.preventDefault()
        try {
            const response = await mutateAsync({ phoneNumber })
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
            case 1: return <SendOtpForm phoneNumber={phoneNumber} setPhonenumber={setPhonenumber} getOtpHandler={getOtpHandler} isPending={isPending} />
            case 2: return <CheckOtp phoneNumber={phoneNumber} setStep={setStep} getOtpHandler={getOtpHandler} otpData={data} time={time} setTime={setTime} />
            default: return null
        }
    }
    return (
        <div>{renderSteps(step)}</div>
    )
}

export default AuthContainer;