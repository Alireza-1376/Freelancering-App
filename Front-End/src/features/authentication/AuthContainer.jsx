import { useState } from "react";
import SendOtpForm from "./SendOtpForm";
import CheckOtp from "./CheckOtp";

function AuthContainer() {
    const [phoneNumber, setPhonenumber] = useState("");
    const [step, setStep] = useState(1);
    function renderSteps(step) {
        switch (step) {
            case 1: return <SendOtpForm setStep={setStep} phoneNumber={phoneNumber} setPhonenumber={setPhonenumber} />
            case 2: return <CheckOtp phoneNumber={phoneNumber} />
            default: return null
        }
    }
    return (
        <div>{renderSteps(step)}</div>
    )
}

export default AuthContainer;