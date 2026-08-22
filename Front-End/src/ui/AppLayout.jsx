import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

function AppLayout() {
    return (
        <div className="grid grid-cols-[15rem_1fr] grid-rows-[auto_1fr] h-screen">
            <Sidebar />
            <Header />
            <div className="container mx-auto sm:max-w-4xl p-4">
                <div className="bg-yellow-100">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default AppLayout;