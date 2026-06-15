import AdminLayout from "../layouts/AdminLayout";

const SettingsAdmin = () => {
    return (
        <AdminLayout>
        <div className="min-h-screen bg-[#050816] text-white p-8">
            <h1 className="text-3xl font-bold mb-8">
                Portfolio Settings
            </h1>

            <div className="space-y-5">
                <input
                    placeholder="Your Name"
                    className="w-full p-4 rounded-xl bg-white/10"
                />

                <input
                    placeholder="Role"
                    className="w-full p-4 rounded-xl bg-white/10"
                />

                <textarea
                    rows="5"
                    placeholder="About Me"
                    className="w-full p-4 rounded-xl bg-white/10"
                />

                <button className="bg-cyan-500 px-6 py-3 rounded-xl">
                    Save Settings
                </button>
            </div>
        </div>
        </AdminLayout>
    );
};

export default SettingsAdmin;