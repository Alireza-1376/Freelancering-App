import { useState } from "react";
import Input from "../../ui/Input";
import { useMutation } from "@tanstack/react-query";
import { completeProfile } from "../../services/authServices";
import toast from "react-hot-toast";
import Loading from "../../ui/Loading";
import { useNavigate } from "react-router-dom";

function CompleteProfile() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const { mutateAsync, isPending } = useMutation({
        mutationFn: completeProfile
    });

    const completeProfileHandler = async (e) => {
        e.preventDefault();
        try {
            const response = await mutateAsync({ name, email, role })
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

    return (
        <div className="w-full sm:max-w-md mx-auto pt-10 px-4 sm:px-0">
            <form className="space-y-6" onSubmit={completeProfileHandler}>
                <Input value={name} onChange={(e) => { setName(e.target.value) }} type="text" title="نام و نام خانوادگی" id="name" />
                <Input value={email} onChange={(e) => { setEmail(e.target.value) }} type="email" title="ایمیل" id="email" />
                <div className="flex justify-center gap-8">
                    <div className="flex items-center gap-2">
                        <input value="OWNER" onChange={(e) => { setRole(e.target.value) }} className="cursor-pointer w-4.5 h-4.5" type="radio" id="OWNER" name="role" />
                        <label htmlFor="OWNER" className="cursor-pointer">کارفرما</label>
                    </div>
                    <div className="flex items-center gap-2">
                        <input value="FREELANCER" onChange={(e) => { setRole(e.target.value) }} className="cursor-pointer w-4.5 h-4.5" type="radio" id="FREELANCER" name="role" />
                        <label htmlFor="FREELANCER" className="cursor-pointer">فریلنسر</label>
                    </div>
                </div>
                {isPending ? <Loading width={60} height={60} /> :
                    <button className="bg-primary-700 text-white w-full p-2 rounded-lg cursor-pointer font-Vazir-Bold hover:shadow-lg hover:shadow-primary-200 transition-all duration-300">ثبت اطلاعات</button>
                }
            </form>
        </div>
    )
}

export default CompleteProfile;