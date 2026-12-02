import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Files,
    Upload,
    MessageSquareText,
    BookOpen,
    GitCompare,
    History,
    FileSearch,
} from "lucide-react";

const Sidebar = () => {

    const menuItems = [
        {
            name: "Dashboard",
            path: "/",
            icon: LayoutDashboard,
        },
        {
            name: "My Documents",
            path: "/documents",
            icon: Files,
        },
        {
            name: "Upload Document",
            path: "/upload",
            icon: Upload,
        },
        {
            name: "Knowledge Assistant",
            path: "/assistant",
            icon: MessageSquareText,
        },
        {
            name: "Question Generator",
            path: "/questions",
            icon: BookOpen,
        },
        {
            name: "Compare Documents",
            path: "/compare",
            icon: GitCompare,
        },
        {
            name: "History",
            path: "/history",
            icon: History,
        },
    ];

    return (
        <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r bg-white">

            {/* Logo */}
            <div className="flex h-20 items-center gap-3 border-b px-6">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <FileSearch size={24} />
                </div>

                <div>
                    <h1 className="text-lg font-bold text-gray-900">
                        DocuSmart
                    </h1>

                    <p className="text-xs text-gray-500">
                        Document Assistant
                    </p>
                </div>

            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Workspace
                </p>

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-blue-50 text-blue-700"
                                        : "text-gray-600 hover:bg-gray-100"
                                }`
                            }
                        >

                            <Icon size={20} />

                            <span>{item.name}</span>

                        </NavLink>
                    );

                })}

            </nav>

            {/* Sidebar Footer */}
            <div className="border-t p-4">

                <div className="rounded-xl bg-gray-50 p-4">

                    <p className="text-sm font-semibold text-gray-800">
                        Smart Document Analyzer
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                        Organize, analyze, and search your documents easily.
                    </p>

                </div>

            </div>

        </aside>
    );
};

export default Sidebar;