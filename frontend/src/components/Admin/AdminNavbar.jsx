import {
    FaBell,
    FaSearch,
    FaUserCircle,
} from "react-icons/fa";

const AdminNavbar = () => {
    return (
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8">
            <div className="relative">
                <FaSearch className="absolute top-4 left-4 text-gray-400" />

                <input
                    type="text"
                    placeholder="Search..."
                    className="pl-12 pr-4 py-3 rounded-xl bg-white/10 outline-none"
                />
            </div>

            <div className="flex items-center gap-6">
                <button>
                    <FaBell size={20} />
                </button>

                <div className="flex items-center gap-3">
                    <FaUserCircle size={30} />

                    <div>
                        <p className="font-semibold">
                            Admin
                        </p>

                        <p className="text-sm text-gray-400">
                            Super Admin
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminNavbar;