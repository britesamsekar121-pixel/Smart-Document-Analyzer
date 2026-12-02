import {
    Search,
    Bell,
    UserCircle,
} from "lucide-react";

const Navbar = () => {

    return (
        <header className="flex h-20 items-center justify-between border-b bg-white px-8">

            {/* Page Title */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    Smart Document Analyzer
                </h2>

                <p className="text-sm text-gray-500">
                    Manage your documents efficiently
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-5">

                {/* Search */}
                <button
                    className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
                    aria-label="Search"
                >
                    <Search size={20} />
                </button>

                {/* Notifications */}
                <button
                    className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
                    aria-label="Notifications"
                >
                    <Bell size={20} />
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 border-l pl-5">

                    <UserCircle
                        size={36}
                        className="text-gray-500"
                    />

                    <div>
                        <p className="text-sm font-semibold text-gray-800">
                            Guest User
                        </p>

                        <p className="text-xs text-gray-500">
                            Student
                        </p>
                    </div>

                </div>

            </div>

        </header>
    );
};

export default Navbar;