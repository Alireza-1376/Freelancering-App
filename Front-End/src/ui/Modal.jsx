import { IoCloseOutline } from "react-icons/io5";
function Modal({ open, title, close, children }) {
    return (
        <div>
            {open &&
                <div className="backdrop-blur-sm bg-secondary-900/20 fixed inset-0 w-full h-screen z-40">
                    <div className="w-[90%] sm:w-100 fixed top-4 sm:top-1/2 left-1/2 sm:-translate-y-1/2 -translate-x-1/2 z-50 bg-white p-4 rounded-md shadow">
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-secondary-200 pb-4 mb-6">
                            <p className="text-secondary-700 text-lg font-Vazir-Bold">{title}</p>
                            <button onClick={close} className="cursor-pointer">
                                <IoCloseOutline size={20} />
                            </button>
                        </div>
                        {/* body */}
                        <div className="text-secondary-700">
                            {children}
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default Modal;