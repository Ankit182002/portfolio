import { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";
import AddProjectModal from "../components/Admin/AddProjectModal";

const ProjectsAdmin = () => {
    const [projects, setProjects] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await API.get("/projects");
            setProjects(res.data.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    const handleEditClick = (project) => {
        setEditingProject(project);
        setModalOpen(true);
    };

    const handleDeleteProject = async (id) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            try {
                await API.delete(`/projects/${id}`);
                fetchProjects();
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <AdminLayout>
            <div className="min-h-screen bg-[#050816] text-white p-8">
                <div className="flex justify-between mb-8">
                    <h1 className="text-3xl font-bold">Projects Management</h1>

                    <button
                        onClick={() => {
                            setEditingProject(null);
                            setModalOpen(true);
                        }}
                        className="bg-cyan-500 px-5 py-3 rounded-xl"
                    >
                        Add Project
                    </button>
                </div>

                <div className="bg-white/5 rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white/10">
                                <th className="p-4 text-left">Title</th>
                                <th className="p-4 text-left">Technologies</th>
                                <th className="p-4 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {projects.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="p-8 text-center text-gray-400">
                                        No projects found. Click "Add Project" to add one.
                                    </td>
                                </tr>
                            ) : (
                                projects.map((project) => (
                                    <tr
                                        key={project._id}
                                        className="border-t border-white/10"
                                    >
                                        <td className="p-4">
                                            {project.title}
                                        </td>

                                        <td className="p-4">
                                            {project.technologies?.join(", ")}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-4">
                                                <button
                                                    onClick={() =>
                                                        handleEditClick(project)
                                                    }
                                                    className="text-cyan-400"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleDeleteProject(project._id)
                                                    }
                                                    className="text-red-500"
                                                >
                                                    <FaTrash />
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

            <AddProjectModal
                open={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setEditingProject(null);
                }}
                fetchProjects={fetchProjects}
                editingProject={editingProject}
            />
        </AdminLayout>
    );
};

export default ProjectsAdmin;