import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { motion } from "framer-motion";
import { loginAdmin } from "../services/authService";

const Login = () => {
    const navigate = useNavigate(); // Added initialization for routing
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Corrected: pulling email and password from the form state object
            const res = await loginAdmin({
                email: form.email,
                password: form.password,
            });

            localStorage.setItem("token", res.token);

            navigate("/admin/dashboard");
        } catch (error) {
            console.error("Login Error:", error);
            alert(error.response?.data?.message || "Invalid credentials. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-[#050816] flex items-center justify-center p-6">
            <motion.form
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white/5 border border-white/10 p-8 rounded-3xl"
            >
                <h2 className="text-4xl font-bold text-white text-center mb-8">
                    Admin Login
                </h2> 

                <input
                    type="email"
                    name="email"
                    value={form.email} // Controlled input component pattern
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/10 text-white mb-5 outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                />

                <input
                    type="password"
                    name="password"
                    value={form.password} // Controlled input component pattern
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/10 text-white mb-5 outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                />

                <button
                    type="submit"
                    className="w-full p-4 rounded-xl bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition-colors cursor-pointer"
                >
                    Login
                </button>
            </motion.form>
        </div>
    );
};

export default Login;