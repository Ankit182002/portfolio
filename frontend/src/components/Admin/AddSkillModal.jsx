import { useState, useEffect } from "react";
import API from "../../services/api";

const AddSkillModal = ({
    open,
    onClose,
    fetchSkills,
    editingSkill,
}) => {

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        percentage: "",
    });

    useEffect(() => {
        if (editingSkill) {
            setFormData({
                name: editingSkill.name || "",
                category: editingSkill.category || "",
                percentage: editingSkill.percentage || "",
            });
        } else {
            setFormData({
                name: "",
                category: "",
                percentage: "",
            });
        }
    }, [editingSkill, open]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingSkill) {
                // If editingSkill exists, find its ID (handles both MongoDB _id and id formats)
                const id = editingSkill._id || editingSkill.id;
                await API.put(`/skills/${id}`, formData);
            } else {
                // Otherwise, create a new skill
                await API.post("/skills", formData);
            }

            await fetchSkills();
            setFormData({
                name: "",
                category: "",
                percentage: "",
            });
            onClose();
        } catch (error) {
            console.error("Error saving skill:", error);
            alert(error.response?.data?.message || "Something went wrong while saving.");
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">
            <form
                onSubmit={handleSubmit}
                className="bg-[#0f172a] p-8 rounded-2xl w-full max-w-md"
            >
                <h2 className="text-2xl text-white mb-6">
                    {editingSkill ? "Edit Skill" : "Add Skill"}
                </h2>

                <input
                    placeholder="Skill Name"
                    value={formData.name}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            name: e.target.value,
                        })
                    }
                    className="w-full p-3 mb-4 rounded bg-white/10 text-white"
                />

                <input
                    placeholder="Category"
                    value={formData.category}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            category: e.target.value,
                        })
                    }
                    className="w-full p-3 mb-4 rounded bg-white/10 text-white"
                />

                <input
                    type="number"
                    placeholder="Percentage"
                    value={formData.percentage}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            percentage: e.target.value,
                        })
                    }
                    className="w-full p-3 mb-6 rounded bg-white/10 text-white"
                />

                <button
                    type="submit"
                    className="w-full bg-cyan-500 py-3 rounded-xl"
                >
                    {editingSkill ? "Update Skill" : "Save Skill"}
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    className="w-full mt-3 bg-gray-600 py-3 rounded-xl"
                >
                    Cancel
                </button>
            </form>
        </div>
    );
};

export default AddSkillModal;