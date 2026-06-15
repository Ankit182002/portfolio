import {
    FaHome,
    FaProjectDiagram,
    FaCode,
    FaGraduationCap,
    FaEnvelope,
    FaCog,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {

    const [open, setOpen] = useState(false);

    const menus = [
        {
            title: "Dashboard",
            icon: <FaHome />,
            path: "/admin/dashboard",
        },
        {
            title: "Projects",
            icon: <FaProjectDiagram />,
            path: "/admin/projects",
        },
        {
            title: "Skills",
            icon: <FaCode />,
            path: "/admin/skills",
        },
        {
            title: "Education",
            icon: <FaGraduationCap />,
            path: "/admin/education",
        },
        {
            title: "Messages",
            icon: <FaEnvelope />,
            path: "/admin/messages",
        },
        {
            title: "Settings",
            icon: <FaCog />,
            path: "/admin/settings",
        },
    ];

    return (
        <>
        <aside className={`fixed lg:static top-0 left-0 h-screen w-72 bg-black border-r border-white/10 p-6 z-50 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
            <h2 className="text-3xl font-bold text-cyan-400 mb-10">
                Admin
            </h2>
            <button onClick={() => setOpen(false)} className="lg:hidden"> <FaTimes /> </button>
        
            <div className="space-y-3">
                {menus.map((menu) => (
                    <Link
                        key={menu.title}
                        to={menu.path}
                        className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-white/10"
                    >
                        {menu.icon}
                        {menu.title}
                    </Link>
                ))}
            </div>
        </aside>
        </>
    );
};

export default Sidebar;