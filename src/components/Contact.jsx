// Contact.jsx
import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (You can integrate backend later)");
  };

  return (
    <section id="contact" className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Contact <span className="text-blue-500">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT SIDE */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Let’s Talk</h3>
            <p className="text-gray-300 mb-6">
              Feel free to reach out anytime. I’ll respond as soon as possible.
            </p>

            <div className="space-y-4">
              <p className="flex items-center gap-3">
                📧 <span className="text-gray-300">muruganofficial21@gmail.com</span>
              </p>
              <p className="flex items-center gap-3">
                📱 <span className="text-gray-300">+91 80728 20518</span>
              </p>
              <p className="flex items-center gap-3">
                📍 <span className="text-gray-300">Nagercoil, India</span>
              </p>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg"
          >
            <div className="mb-4">
              <label className="block text-gray-300 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
                className="w-full p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 py-3 mt-2 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
