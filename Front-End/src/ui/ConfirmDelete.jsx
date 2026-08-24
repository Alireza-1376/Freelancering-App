function ConfirmDelete({ title, onClose , onConfirm }) {
    return (
        <div>
            <div className="mb-8">
                <h2 className="text-base">آیا از حذف {title} مطمئن هستید ؟</h2>
            </div>
            <div className="flex items-center justify-between gap-8">
                <button onClick={onClose} className="bg-primary-800 transition-all duration-200 hover:shadow-lg hover:shadow-primary-200 p-2 rounded-md text-white flex-1 cursor-pointer">لغو</button>
                <button onClick={onConfirm} className="text-error transition-all duration-200 border border-error hover:shadow-lg hover:shadow-red-200 rounded-md p-2 flex-1 cursor-pointer">تایید</button>
            </div>
        </div>
    )
}

export default ConfirmDelete