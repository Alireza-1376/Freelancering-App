import Input from "../../ui/Input";
import Loading from "../../ui/Loading";

function SendOtpForm({ phoneNumber, setPhonenumber, getOtpHandler, isPending }) {


    return (
        <div className="w-full sm:max-w-md mx-auto pt-10 px-4 sm:px-0">
            <form className="space-y-6" onSubmit={getOtpHandler}>
                <Input value={phoneNumber} onChange={(e) => { setPhonenumber(e.target.value) }} type="text" title="شماره موبایل" id="phoneNumber"/>
                {isPending ? <Loading width={60} height={60} /> :
                    <button className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">ارسال کد تایید</button>
                }
            </form>
        </div>
    )
}

export default SendOtpForm;