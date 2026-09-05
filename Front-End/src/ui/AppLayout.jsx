import { cloneElement, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";

function AppLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    return (
        <div className="min-h-screen dark:bg-secondary-700 dark:text-secondary-0">
            {cloneElement(children, {
                isOpen: isSidebarOpen,
                onClose: () => setIsSidebarOpen(false),
            })}
            <Header onMenuClick={() => setIsSidebarOpen((isOpen) => !isOpen)} />
            <main className="min-h-[calc(100vh-4.5rem)] overflow-auto p-4 md:mr-60">
                <div className="">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default AppLayout;