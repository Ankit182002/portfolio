import { useState } from "react";
import { FaBars, FaTimes, FaGithub, FaLinkedin} from "react-icons/fa";


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        "Home",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Contact",
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/30 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="text-2xl font-bold text-white">
                        &lt;DevPortfolio /&gt;
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-gray-300 hover:text-white transition duration-300"
                            >
                                {link}
                            </a>
                        ))}
                    </div>

                    {/* Social Icons */}
                    <div className="hidden md:flex items-center gap-4">
                        <a href="#">
                            <FaGithub className="text-white text-xl hover:scale-110 transition" />
                        </a>

                        <a href="#">
                            <FaLinkedin className="text-white text-xl hover:scale-110 transition" />
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white text-2xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden pb-5 flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-gray-300"
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;