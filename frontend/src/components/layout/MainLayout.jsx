import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const MainLayout = () => {

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="ml-64">

                {/* Navbar */}
                <Navbar />

                {/* Current Page */}
                <main className="p-8">

                    <Outlet />

                </main>

            </div>

        </div>
    );
};

export default MainLayout;