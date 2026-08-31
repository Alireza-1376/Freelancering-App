import { Outlet } from "react-router-dom";
import Header from "./Header";

function AppLayout({ children }) {
    return (
        <div className="grid dark:bg-secondary-700 dark:text-secondary-0 grid-cols-[15rem_1fr] grid-rows-[auto_1fr] h-screen">
            {children}
            <Header />
            <div className="container mx-auto sm:max-w-6xl overflow-auto p-4">
                <div className="">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default AppLayout;