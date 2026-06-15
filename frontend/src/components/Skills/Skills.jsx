import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../../services/api";

const Skills = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const res = await API.get("/skills");
            setSkills(res.data.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const groupedSkills = skills.reduce(
        (acc, skill) => {
            if (!acc[skill.category]) {
                acc[skill.category] = [];
            }

            acc[skill.category].push(skill);

            return acc;
        },
        {}
    );

    if (loading) {
        return (
            <div className="py-24 text-center text-cyan-400">
                Loading Skills...
            </div>
        );
    }


    return (
        <section
            id="skills"
            className="py-24 bg-black text-white"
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
                        What I Know
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Skills & Technologies
                    </h2>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {Object.entries(groupedSkills).map(
                        ([category, items], index) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                viewport={{ once: true }}
                                className="bg-white/5 border border-white/10 rounded-3xl p-8"
                            >
                                <h3 className="text-2xl font-semibold mb-8 text-cyan-400">
                                    {category}
                                </h3>

                                <div className="space-y-6">
                                    {items.map((skill) => (
                                        <div key={skill._id}>
                                            <div className="flex justify-between mb-2">
                                                <span>{skill.name}</span>

                                                <span>
                                                    {skill.percentage}%
                                                </span>
                                            </div>

                                            <div className="w-full bg-white/10 rounded-full h-3">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{
                                                        width: `${skill.percentage}%`,
                                                    }}
                                                    transition={{
                                                        duration: 1,
                                                    }}
                                                    viewport={{ once: true }}
                                                    className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    )}
                </div>

                {/* Tech Badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-4 mt-16"
                >
                    {[
                        "React",
                        "Node.js",
                        "Express",
                        "MongoDB",
                        "PostgreSQL",
                        "Prisma",
                        "JWT",
                        "Cloudinary",
                        "GitHub",
                        "Tailwind",
                    ].map((tech) => (
                        <span
                            key={tech}
                            className="px-5 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300"
                        >
                            {tech}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;