import { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";
import AddSkillModal from "../components/Admin/AddSkillModal";

const SkillsAdmin = () => {
    const [skills, setSkills] = useState([]);
    const [editingSkill, setEditingSkill] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const res = await API.get("/skills");
            setSkills(res.data.data || []);
        } catch (error) {
            console.error("Error fetching skills:", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this skill?")) {
            try {
                await API.delete(`/skills/${id}`);
                    setSkills(skills.filter((skill) => skill._id !== id && skill.id !== id));
            } catch (error) {
                console.error("Error deleting skill:", error);
                alert("Failed to delete the skill. Please try again.");
            }
        }
    };

    return (
        <>
        <AdminLayout>
            <div className="min-h-screen bg-[#050816] text-white p-8">
                <div className="flex justify-between mb-8">
                    <h1 className="text-3xl font-bold">
                        Skills Management
                    </h1>

                    <button onClick={() => setModalOpen(true)} className="bg-cyan-500 px-5 py-3 rounded-xl">
                        Add Skill
                    </button>
                </div>

                <div className="bg-white/5 rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th className="p-4 text-left">
                                    Skill
                                </th>
                                <th className="p-4 text-left">
                                    Category
                                </th>
                                <th className="p-4 text-left">
                                    Level
                                </th>
                                <th className="p-4 text-left">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {skills.map((skill) => (
                                <tr
                                    key={skill._id}
                                    className="border-t border-white/10"
                                >
                                    <td className="p-4">
                                        {skill.name}
                                    </td>

                                    <td className="p-4">
                                        {skill.category}
                                    </td>

                                    <td className="p-4">
                                        {skill.percentage}%
                                    </td>

                                    <td className="p-4">
                                        <div className="flex gap-3">
                                            <button className="text-yellow-400" onClick={() => {
                                                setEditingSkill(skill); setModalOpen(true);
                                            }} >
                                                <FaEdit />
                                            </button>

                                            <button onClick={() => handleDelete(skill._id)} className="text-red-400 hover:text-red-600">
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
        
         <AddSkillModal
            open={modalOpen}
            onClose={() => {
                setModalOpen(false);
                setEditingSkill(null);
            }}
            fetchSkills={fetchSkills}
            editingSkill={editingSkill}
    />
        </>
    );

};

export default SkillsAdmin;