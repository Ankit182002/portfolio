import Sidebar from "../components/Admin/Sidebar";
import AdminNavbar from "../components/Admin/AdminNavbar";

const AdminLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex bg-[#050816] text-white">
            <Sidebar />

            <div className="flex-1 lg:ml-0">
                <AdminNavbar />

                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;