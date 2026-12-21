import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const MainLayout = ({ user, onLogout, isLoggingOut }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={onLogout} isLoggingOut={isLoggingOut} />

      <div className="ml-64">
        <Navbar user={user} />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
