import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useState } from "react";
import ProjectModal from "./ProjectModal";





const projects = [

        {
            id: 1,
            title: "KaamWalla",
            description:
                "A service booking platform connecting users with local service providers with role-based authentication and dashboards.",
            image:
                "https://images.unsplash.com/photo-1551434678-e076c223a692",
            technologies: [
                "React",
                "Node.js",
                "MongoDB",
                "Express",
            ],
            features: [
                "User Authentication",
                "Role Based Dashboard",
                "Service Booking",
                "Review System",
                "Admin Panel"
            ],
            github: "#",
            live: "#",
        },
        {
            id: 2,
            title: "Education Platform",
            description:
                "AI-powered learning platform with student and teacher dashboards, assignments, attendance and analytics.",
            image:
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
            technologies: [
                "React",
                "PostgreSQL",
                "Prisma",
                "Node.js",
            ],
            features: [
                "User Authentication",
                "Role Based Dashboard",
                "Service Booking",
                "Review System",
                "Admin Panel"
            ],
            github: "#",
            live: "#",
        },

        {
            id: 3,
            title: "Portfolio Website",
            description:
                "Modern portfolio with PostgreSQL backend, Cloudinary uploads, Resend emails and admin dashboard.",
            image:
                "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
            technologies: [
                "React",
                "Tailwind",
                "Framer Motion",
                "Express",
            ],
            features: [
                "User Authentication",
                "Role Based Dashboard",
                "Service Booking",
                "Review System",
                "Admin Panel"
            ],
            github: "#",
            live: "#",
        },
    
];

const Projects = () => {
     const [selectedProject, setSelectedProject] = useState(null);
    return (
        <section
            id="projects"
            className="py-24 bg-[#050816] text-white"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-cyan-400 uppercase tracking-widest">
                        My Work
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Featured Projects
                    </h2>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            onClick={() => setSelectedProject(project)}
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            viewport={{ once: true }}
                            whileHover={{
                                y: -10,
                            }}
                            className=" cursor-pointer bg-white/5 border border-white/10 rounded-3xl overflow-hidden"
                        >
                            {/* Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-56 object-cover hover:scale-110 transition duration-500"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 mt-4 leading-7">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 mt-5">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-sm rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-4 mt-6">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition"
                                    >
                                        <FaGithub />
                                        GitHub
                                    </a>

                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-2 px-4 py-2 bg-cyan-500 rounded-lg hover:bg-cyan-600 transition"
                                    >
                                        <FaExternalLinkAlt />
                                        Live
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
};

export default Projects;