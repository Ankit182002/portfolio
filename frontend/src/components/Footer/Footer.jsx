import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaHeart,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 text-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
                <div className="grid md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-cyan-400">
                            DevPortfolio
                        </h2>

                        <p className="text-gray-400 mt-4 leading-7">
                            Full Stack Developer passionate about
                            building scalable web applications and
                            solving real-world problems.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-gray-400">
                            <a href="#home">Home</a>
                            <a href="#about">About</a>
                            <a href="#skills">Skills</a>
                            <a href="#projects">Projects</a>
                            <a href="#contact">Contact</a>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">
                            Connect
                        </h3>

                        <div className="flex gap-5 text-2xl">
                            <a href="#">
                                <FaGithub />
                            </a>

                            <a href="#">
                                <FaLinkedin />
                            </a>

                            <a href="#">
                                <FaTwitter />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-400">
                    <p className="flex justify-center items-center gap-2">
                        Made by 
                        by Ankit Yadaav
                    </p>

                    <p className="mt-2">
                        © {new Date().getFullYear()} All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;