import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-50 bg-black/80 flex justify-center items-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#0f172a] text-white max-w-4xl w-full rounded-3xl overflow-hidden relative"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.8 }}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 text-2xl"
                    >
                        <FaTimes />
                    </button>

                    {/* Image */}
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-72 object-cover"
                    />

                    {/* Content */}
                    <div className="p-8">
                        <h2 className="text-3xl font-bold">
                            {project.title}
                        </h2>

                        <p className="text-gray-300 mt-5 leading-8">
                            {project.description}
                        </p>

                        {/* Features */}
                        <div className="mt-8">
                            <h3 className="text-xl font-semibold mb-3">
                                Features
                            </h3>

                            <ul className="list-disc ml-6 text-gray-400 space-y-2">
                                {project.features?.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Tech Stack */}
                        <div className="mt-8 flex flex-wrap gap-3">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4 mt-8">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 px-5 py-3 bg-white/10 rounded-xl"
                            >
                                <FaGithub />
                                GitHub
                            </a>

                            <a
                                href={project.live}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 px-5 py-3 bg-cyan-500 rounded-xl"
                            >
                                <FaExternalLinkAlt />
                                Live Demo
                            </a>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProjectModal;