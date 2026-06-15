import { useState, useEffect } from "react";
import API from "../../services/api";

const AddProjectModal = ({
    open,
    onClose,
    fetchProjects,
    editingProject,
}) => {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        github: "",
        live: "",
        technologies: "",
        features: "",
    });

    useEffect(() => {
        if (editingProject) {
            setFormData({
                title: editingProject.title || "",
                description: editingProject.description || "",
                github: editingProject.github || "",
                live: editingProject.live || "",
                technologies:
                    editingProject.technologies?.join(", ") || "",
                features:
                    editingProject.features?.join(", ") || "",
            });
        } else {
            setFormData({
                title: "",
                description: "",
                github: "",
                live: "",
                technologies: "",
                features: "",
            });
        }
    }, [editingProject, open]);

    if (!open) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                ...formData,
                technologies: formData.technologies
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),

                features: formData.features
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
            };

            if (editingProject) {
                await API.put(
                    `/projects/${editingProject._id}`,
                    payload
                );
            } else {
                await API.post(
                    "/projects",
                    payload
                );
            }

            await fetchProjects();

            onClose();

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
            <form
                onSubmit={handleSubmit}
                className="bg-[#0f172a] p-8 rounded-3xl w-full max-w-xl"
            >
                <h2 className="text-2xl font-bold mb-6 text-white">
                    {editingProject
                        ? "Edit Project"
                        : "Add Project"}
                </h2>

                <div className="space-y-4">

                    <input
                        value={formData.title}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                title: e.target.value,
                            })
                        }
                        placeholder="Project Title"
                        className="w-full p-4 rounded-xl bg-white/10 text-white"
                    />

                    <textarea
                        rows="4"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value,
                            })
                        }
                        placeholder="Description"
                        className="w-full p-4 rounded-xl bg-white/10 text-white"
                    />

                    <input
                        value={formData.github}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                github: e.target.value,
                            })
                        }
                        placeholder="Github Link"
                        className="w-full p-4 rounded-xl bg-white/10 text-white"
                    />

                    <input
                        value={formData.live}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                live: e.target.value,
                            })
                        }
                        placeholder="Live Link"
                        className="w-full p-4 rounded-xl bg-white/10 text-white"
                    />

                    <input
                        value={formData.technologies}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                technologies: e.target.value,
                            })
                        }
                        placeholder="React, Node.js, MongoDB"
                        className="w-full p-4 rounded-xl bg-white/10 text-white"
                    />

                    <input
                        value={formData.features}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                features: e.target.value,
                            })
                        }
                        placeholder="Authentication, Dashboard, API"
                        className="w-full p-4 rounded-xl bg-white/10 text-white"
                    />

                    <button
                        type="submit"
                        className="w-full p-4 bg-cyan-500 rounded-xl"
                    >
                        {editingProject
                            ? "Update Project"
                            : "Save Project"}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full p-4 bg-gray-700 rounded-xl"
                    >
                        Cancel
                    </button>

                </div>
            </form>
        </div>
    );
};

export default AddProjectModal;