import { IoCloseOutline } from "react-icons/io5";
import useClickOutside from "../hooks/useClickOutside";
function Modal({ open, title, close, children }) {
    const { ref } = useClickOutside(close)
    
    return (
        <div>
            {open &&
                <div className="backdrop-blur-sm bg-secondary-900/20  fixed inset-0 w-full h-screen z-40">
                    <div ref={ref} className="w-[90%] sm:w-100 fixed top-4 dark:shadow-lg dark:shadow-secondary-500 dark:bg-secondary-700 dark:text-secondary-50 sm:top-1/2 left-1/2 sm:-translate-y-1/2 -translate-x-1/2 z-50 bg-white rounded-md shadow">
                        {/* Header */}
                        <div className="p-4 overflow-auto max-h-[90vh] scrollbar-thin">
                            <div className="flex items-center justify-between border-b border-secondary-200 pb-4 mb-6">
                                <p className="text-secondary-700 dark:text-secondary-50 text-lg font-Vazir-Bold">{title}</p>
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
                </div>
            }
        </div>
    )
}

export default Modal;