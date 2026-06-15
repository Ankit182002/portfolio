import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const experiences = [
    {
        title: "Full Stack Developer",
        company: "Personal Projects",
        period: "2024 - Present",
        description:
            "Building MERN applications, PostgreSQL backends, authentication systems, dashboards and cloud-integrated projects.",
    },
    {
        title: "Freelance Developer",
        company: "Self Learning & Client Work",
        period: "2023 - Present",
        description:
            "Developing responsive websites and full-stack applications while learning advanced software architecture.",
    },
];

const education = [
    {
        title: "Master of Computer Applications (MCA)",
        institute: "Your University",
        period: "2025 - Present",
        description:
            "Focused on software engineering, web development, databases, cloud computing and system design.",
    },
    {
        title: "Bachelor's Degree",
        institute: "Your College",
        period: "Completed",
        description:
            "Built strong foundations in programming, data structures and computer science concepts.",
    },
];

const TimelineCard = ({ icon, title, subtitle, period, description }) => (
    <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="relative pl-12"
    >
        <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
            {icon}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-semibold">{title}</h3>

            <p className="text-cyan-400 mt-1">{subtitle}</p>

            <p className="text-gray-500 mt-2">{period}</p>

            <p className="text-gray-300 mt-4 leading-7">
                {description}
            </p>
        </div>
    </motion.div>
);

const Timeline = () => {
    return (
        <section
            id="experience"
            className="py-24 bg-black text-white"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Heading */}
                <div className="text-center mb-16">
                    <p className="text-cyan-400 uppercase tracking-widest">
                        Career Journey
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Experience & Education
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Experience */}
                    <div>
                        <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
                            <FaBriefcase />
                            Experience
                        </h3>

                        <div className="space-y-8 border-l border-white/10 ml-5">
                            {experiences.map((item, index) => (
                                <TimelineCard
                                    key={index}
                                    icon={<FaBriefcase />}
                                    title={item.title}
                                    subtitle={item.company}
                                    period={item.period}
                                    description={item.description}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div>
                        <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
                            <FaGraduationCap />
                            Education
                        </h3>

                        <div className="space-y-8 border-l border-white/10 ml-5">
                            {education.map((item, index) => (
                                <TimelineCard
                                    key={index}
                                    icon={<FaGraduationCap />}
                                    title={item.title}
                                    subtitle={item.institute}
                                    period={item.period}
                                    description={item.description}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;