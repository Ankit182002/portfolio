import AdminLayout from "../layouts/AdminLayout";

const Dashboard = () => {
    return (
        <AdminLayout>
            <h1 className="text-4xl font-bold">
                Dashboard
            </h1>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
                <div className="bg-white/5 p-6 rounded-2xl">
                    <h3>Total Projects</h3>
                    <p className="text-4xl font-bold mt-3">
                        12
                    </p>
                </div>

                <div className="bg-white/5 p-6 rounded-2xl">
                    <h3>Total Skills</h3>
                    <p className="text-4xl font-bold mt-3">
                        18
                    </p>
                </div>

                <div className="bg-white/5 p-6 rounded-2xl">
                    <h3>Messages</h3>
                    <p className="text-4xl font-bold mt-3">
                        7
                    </p>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;