import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaDownload,
    FaArrowRight,
} from "react-icons/fa";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
        >
            {/* Background Glow */}
            <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-[180px] opacity-20 top-0 left-0" />

            <div className="absolute w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[180px] opacity-20 bottom-0 right-0" />

            <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-10 items-center relative z-10">
                {/* Left */}
                <motion.div
                    initial={{ opacity: 0, x: -70 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-cyan-400 font-medium">
                        👋 Hello, I'm
                    </span>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mt-4">
                        ANKIT YADAV
                    </h1>

                    <h2 className="text-2xl md:text-3xl text-gray-300 mt-4">
                        Full Stack MERN Developer
                    </h2>

                    <p className="text-gray-400 mt-6 max-w-xl leading-relaxed">
                        I build modern web applications using React,
                        Node.js, Express, PostgreSQL, MongoDB and
                        cloud technologies. Passionate about creating
                        scalable and beautiful digital products.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 mt-8">
                        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition">
                            View Projects
                            <FaArrowRight />
                        </button>

                        <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition">
                            <FaDownload />
                            Resume
                        </button>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-5 mt-8">
                        <a href="#">
                            <FaGithub className="text-white text-3xl hover:text-cyan-400 transition" />
                        </a>

                        <a href="#">
                            <FaLinkedin className="text-white text-3xl hover:text-cyan-400 transition" />
                        </a>
                    </div>
                </motion.div>

                {/* Right */}
                <motion.div
                    initial={{ opacity: 0, x: 70 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center"
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-30 rounded-full"></div>

                        <img
                            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Profile"
                            className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-cyan-400 shadow-2xl"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;