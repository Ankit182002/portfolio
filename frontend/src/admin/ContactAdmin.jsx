import { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";

const ContactAdmin = () => {
    const [contacts, setContacts] = useState([]);

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const res = await API.get("/contact");

            setContacts(res.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete Contact?"))
            return;

        try {
            await API.delete(
                `/contact/${id}`
            );

            fetchContacts();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <AdminLayout>
            <div className="p-8 text-white">
                <h1 className="text-3xl font-bold mb-8">
                    Contact Management
                </h1>

                <div className="bg-white/5 rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white/10">
                                <th className="p-4 text-left">
                                    Name
                                </th>

                                <th className="p-4 text-left">
                                    Email
                                </th>

                                <th className="p-4 text-left">
                                    Subject
                                </th>

                                <th className="p-4 text-left">
                                    Message
                                </th>

                                <th className="p-4 text-left">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {contacts.map((contact) => (
                                <tr
                                    key={contact._id}
                                    className="border-t border-white/10"
                                >
                                    <td className="p-4">
                                        {contact.name}
                                    </td>

                                    <td className="p-4">
                                        {contact.email}
                                    </td>

                                    <td className="p-4">
                                        {contact.subject}
                                    </td>

                                    <td className="p-4 max-w-md truncate">
                                        {contact.message}
                                    </td>

                                    <td className="p-4">
                                        <button
                                            onClick={() =>
                                                handleDelete(
                                                    contact._id
                                                )
                                            }
                                            className="text-red-500"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
};

export default ContactAdmin;