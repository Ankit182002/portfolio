import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import API from "../../services/api";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post(
        "/contact",
        formData
      );

      toast.success(
        "Message Sent Successfully"
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed To Send Message"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#050816] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Let's Work Together
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="space-y-6">
              <div className="bg-white/5 p-5 rounded-2xl">
                <FaEnvelope className="text-cyan-400 text-2xl mb-2" />
                <h3>Email</h3>
                <p>imankit223@gmail.com</p>
              </div>

              <div className="bg-white/5 p-5 rounded-2xl">
                <FaPhone className="text-cyan-400 text-2xl mb-2" />
                <h3>Phone</h3>
                <p>+91 8968785423</p>
              </div>

              <div className="bg-white/5 p-5 rounded-2xl">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl mb-2" />
                <h3>Location</h3>
                <p>Bihar, India</p>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input
              required
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <input
              required
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <input
              name="subject"
              placeholder="Subject"

              value={formData.subject}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <textarea
              required
              rows="6"
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-cyan-500 rounded-xl"
            >
              {loading
                ? "Sending..."
                : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;