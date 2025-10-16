import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUserAlt, FaLock } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get saved user credentials from localStorage
    const savedUser = JSON.parse(localStorage.getItem("userData"));

    if (!savedUser) {
      setMessage("⚠️ No account found! Please sign up first.");
      return;
    }

    // Check if username and password match
    if (
      formData.username === savedUser.name &&
      formData.password === savedUser.password
    ) {
      localStorage.setItem("loggedInUser", JSON.stringify(formData.username));
      setMessage(`✅ Welcome back, ${formData.username}! You can now post reviews.`);
    } else {
      setMessage("❌ Invalid username or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-200 via-pink-200 to-purple-200 px-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden"
      >
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-pink-300 via-orange-200 to-purple-300 opacity-30"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        ></motion.div>

        <motion.h2
          className="text-3xl font-extrabold text-center mb-6 relative z-10 text-purple-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          🔐 Login to <span className="text-orange-600">Foodie</span>
        </motion.h2>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 flex flex-col gap-5"
        >
          {/* Username */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center border rounded-xl px-4 py-3 shadow-sm bg-gray-50"
          >
            <FaUserAlt className="text-gray-500 mr-3" />
            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
              required
            />
          </motion.div>

          {/* Password */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex items-center border rounded-xl px-4 py-3 shadow-sm bg-gray-50"
          >
            <FaLock className="text-gray-500 mr-3" />
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-gray-700"
              required
            />
          </motion.div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            🚀 Login
          </motion.button>
        </form>

        {/* Message display */}
        {message && (
          <p className="text-center mt-4 font-semibold text-gray-700">{message}</p>
        )}

        <motion.p
          className="mt-6 text-center text-gray-600 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          Don’t have an account?{" "}
          <a
            href="/signup"
            className="text-pink-600 font-semibold hover:underline"
          >
            Sign Up
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;
