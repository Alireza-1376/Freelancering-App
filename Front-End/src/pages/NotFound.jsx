import { HiArrowRight } from "react-icons/hi"
import useMoveBack from "../hooks/useMoveBack"

function NotFound() {
    const moveBack = useMoveBack()
    return (
        <div className="flex flex-col items-center gap-8 pt-10">
            <div>
                <h2 className="font-Vazir-Bold text-xl text-secondary-700">صفحه ای که دنبالش بودید ، پیدا نشد</h2>
            </div>
            <button onClick={() => {moveBack()}} className="flex cursor-pointer items-center gap-2">
                <HiArrowRight className="text-secondary-600 cursor-pointer" size={24} />
                <span>بازگشت</span>
            </button>
        </div>

    )
}

export default NotFound