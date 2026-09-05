import { FaXmark } from "react-icons/fa6";

function Sidebar({ children, isOpen, onClose }) {
    return (
        <>
            <button
                type="button"
                aria-label="بستن منو"
                onClick={onClose}
                className={`fixed inset-0 z-30 bg-black/30 transition-opacity md:hidden ${isOpen ? "visible opacity-100" : "invisible opacity-0"
                    }`}
            />
            <aside
                className={`fixed right-0 top-0 z-40 h-screen w-60 border-l border-secondary-200 bg-white md:bg-secondary-50 p-4 transition-transform duration-300 dark:border-secondary-500 dark:bg-secondary-700 md:translate-x-0 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <button
                    type="button"
                    aria-label="بستن منو"
                    onClick={onClose}
                    className="mb-4 md:hidden flex justify-end w-full cursor-pointer text-xl text-secondary-700 dark:text-secondary-0"
                >
                    <FaXmark />
                </button>
                <ul className="flex flex-col gap-4">
                    {children}
                </ul>
            </aside>
        </>
    )
}

export default Sidebar;