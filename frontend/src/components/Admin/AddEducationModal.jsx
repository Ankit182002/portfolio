import { useState, useEffect } from "react";
import API from "../../services/api";

const AddEducationModal = ({
    open,
    onClose,
    fetchEducation,
    editingEducation,
}) => {
    const [formData, setFormData] = useState({
        degree: "",
        institution: "",
        duration: "",
        description: "",
    });

    useEffect(() => {
        if (editingEducation) {
            setFormData({
                degree: editingEducation.degree || "",
                institution: editingEducation.institution || "",
                duration: editingEducation.duration || "",
                description: editingEducation.description || "",
            });
        } else {
            setFormData({
                degree: "",
                institution: "",
                duration: "",
                description: "",
            });
        }
    }, [editingEducation, open]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingEducation) {
                const id = editingEducation._id || editingEducation.id;
                await API.put(`/education/${id}`, formData);
            } else {
                await API.post("/education", formData);
            }
            await fetchEducation();
            onClose();
        } catch (error) {
            console.error(error);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
            <form 
                onSubmit={handleSubmit}
                className="bg-[#0f172a] p-8 rounded-3xl w-full max-w-xl text-white overflow-y-auto max-h-[90vh]"
            >
                <h2 className="text-2xl font-bold mb-6">
                    {editingEducation ? "Edit Education" : "Add Education"}
                </h2>

                <div className="space-y-4">
                    <input
                        required
                        name="degree"
                        value={formData.degree}
                        onChange={handleChange}
                        placeholder="Degree"
                        className="w-full p-4 rounded-xl bg-white/10 outline-none"
                    />

                    <input
                        required
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        placeholder="Institution"
                        className="w-full p-4 rounded-xl bg-white/10 outline-none"
                    />

                    <input
                        required
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="2024-2026"
                        className="w-full p-4 rounded-xl bg-white/10 outline-none"
                    />

                    <textarea
                        rows="4"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Description"
                        className="w-full p-4 rounded-xl bg-white/10 outline-none resize-none"
                    />

                    <div className="flex gap-4 pt-2">
                        <button 
                            type="submit" 
                            className="flex-1 p-4 bg-cyan-500 rounded-xl font-semibold text-white"
                        >
                            {editingEducation ? "Update Education" : "Save Education"}
                        </button>
                        <button 
                            type="button"
                            onClick={onClose}
                            className="flex-1 p-4 bg-white/10 rounded-xl font-semibold text-white"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddEducationModal;