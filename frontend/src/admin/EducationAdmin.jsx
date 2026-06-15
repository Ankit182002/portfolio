import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";
import AddEducationModal from "../components/Admin/AddEducationModal";

const EducationAdmin = () => {
    const [education, setEducation] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingEducation, setEditingEducation] = useState(null);

    useEffect(() => {
        fetchEducation();
    }, []);

    const fetchEducation = async () => {
        try {
            const res = await API.get("/education");
            setEducation(res.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    const handleEditClick = (edu) => {
        setEditingEducation(edu);
        setModalOpen(true);
    };

    const handleDeleteEducation = async (id) => {
        if (window.confirm("Are you sure you want to delete this education record?")) {
            try {
                await API.delete(`/education/${id}`);
                fetchEducation();
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <AdminLayout>
            <div className="min-h-screen bg-[#050816] text-white p-8">
                <div className="flex justify-between mb-8">
                    <h1 className="text-3xl font-bold">Education</h1>

                    <button
                        onClick={() => {
                            setEditingEducation(null);
                            setModalOpen(true);
                        }}
                        className="bg-cyan-500 px-5 py-3 rounded-xl"
                    >
                        Add Education
                    </button>
                </div>

                <div className="bg-white/5 rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white/10 text-left">
                                <th className="p-4">Degree</th>
                                <th className="p-4">Institution</th>
                                <th className="p-4">Duration</th>
                                <th className="p-4">Description</th>
                            </tr>
                        </thead>

                        <tbody>
                            {education.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="p-8 text-center text-gray-400">
                                        No education history found. Click "Add Education" to add one.
                                    </td>
                                </tr>
                            ) : (
                                education.map((edu) => (
                                    <tr
                                        key={edu._id || edu.id}
                                        className="border-t border-white/10"
                                    >
                                        <td className="p-4 font-semibold">{edu.degree}</td>
                                        <td className="p-4 text-gray-300">{edu.institution}</td>
                                        <td className="p-4 text-gray-300">{edu.duration}</td>
                                        <td className="p-4 text-gray-300">{edu.description}</td>
                                        <td className="p-4">
                                            <div className="flex gap-4">
                                                <button
                                                    onClick={() => handleEditClick(edu)}
                                                    className="text-cyan-400"
                                                >
                                                    <FaEdit size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteEducation(edu._id || edu.id)}
                                                    className="text-red-500"
                                                >
                                                    <FaTrash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AddEducationModal
                open={modalOpen}
                onClose={() => {setModalOpen(false);
                    setEditingEducation(null);
                }}
                fetchEducation={fetchEducation}
                editingEducation={editingEducation}
            />
        </AdminLayout>
    );
};

export default EducationAdmin;