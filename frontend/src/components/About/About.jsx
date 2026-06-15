import { motion } from "framer-motion";
import {
    FaCode,
    FaLaptopCode,
    FaProjectDiagram,
    FaGraduationCap,
} from "react-icons/fa";

const stats = [
    {
        icon: <FaCode />,
        value: "15+",
        label: "Technologies",
    },
    {
        icon: <FaProjectDiagram />,
        value: "20+",
        label: "Projects",
    },
    {
        icon: <FaLaptopCode />,
        value: "2+",
        label: "Years Learning",
    },
    {
        icon: <FaGraduationCap />,
        value: "MCA",
        label: "Student",
    },
];

const About = () => {
    return (
        <section
            id="about"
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
                        Get To Know Me
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        About Me
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-14 items-center">
                    {/* Left Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -70 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
                            <h3 className="text-2xl font-semibold mb-6">
                                Full Stack Developer
                            </h3>

                            <p className="text-gray-300 leading-8">
                                I am a passionate Full Stack Developer focused on
                                building scalable web applications using React,
                                Node.js, Express, PostgreSQL, MongoDB and modern
                                cloud technologies.
                            </p>

                            <p className="text-gray-300 leading-8 mt-4">
                                My goal is to create high-performance applications
                                with clean architecture, responsive UI, secure APIs,
                                and excellent user experiences.
                            </p>

                            <p className="text-gray-300 leading-8 mt-4">
                                Currently pursuing MCA while continuously improving
                                my skills through real-world projects.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 70 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <div className="grid grid-cols-2 gap-5">
                            {stats.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:scale-105 transition"
                                >
                                    <div className="text-cyan-400 text-3xl flex justify-center mb-4">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-3xl font-bold">
                                        {item.value}
                                    </h3>

                                    <p className="text-gray-400 mt-2">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <h3 className="text-3xl font-bold text-center mb-12">
                        Journey
                    </h3>

                    <div className="space-y-8">
                        <div className="border-l-4 border-cyan-400 pl-6">
                            <h4 className="text-xl font-semibold">
                                MCA Student
                            </h4>
                            <p className="text-gray-400">
                                Pursuing Master of Computer Applications.
                            </p>
                        </div>

                        <div className="border-l-4 border-purple-500 pl-6">
                            <h4 className="text-xl font-semibold">
                                Full Stack Development
                            </h4>
                            <p className="text-gray-400">
                                Learning MERN Stack, PostgreSQL, Cloud Services and
                                Clean Architecture.
                            </p>
                        </div>

                        <div className="border-l-4 border-pink-500 pl-6">
                            <h4 className="text-xl font-semibold">
                                Building Real Projects
                            </h4>
                            <p className="text-gray-400">
                                Portfolio Websites, Task Platforms, Educational Apps
                                and Enterprise-Level Applications.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;