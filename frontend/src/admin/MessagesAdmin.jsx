import { FaTrash } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";

const MessagesAdmin = () => {
    const messages = [
        {
            id: 1,
            name: "John",
            email: "john@gmail.com",
            message: "Interested in collaboration",
        },
    ];

    return (
        <AdminLayout>
        <div className="min-h-screen bg-[#050816] text-white p-8">
            <h1 className="text-3xl font-bold mb-8">
                Contact Messages
            </h1>

            <div className="space-y-5">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className="bg-white/5 p-6 rounded-2xl"
                    >
                        <div className="flex justify-between">
                            <div>
                                <h3 className="font-bold">
                                    {msg.name}
                                </h3>

                                <p className="text-cyan-400">
                                    {msg.email}
                                </p>
                            </div>

                            <button>
                                <FaTrash />
                            </button>
                        </div>

                        <p className="mt-4">
                            {msg.message}
                        </p>
                    </div>
                ))}
            </div>
        </div>
        </AdminLayout>
    );
};

export default MessagesAdmin;