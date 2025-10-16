import React, { useState } from "react";
import { FaUserAlt, FaEnvelope, FaLock } from "react-icons/fa";
import { motion } from "framer-motion"; // For animations
// import food1 from "./pics/about.jpg"; // floating food icons
// import food2 from "./pics/about.jpg";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = (e) => {
  e.preventDefault();
  localStorage.setItem("userData", JSON.stringify(formData));
  alert(`Sign Up Success! Welcome, ${formData.name}`);
};

  return (
    <div className="relative min-h-screen bg-gradient-to-r from-pink-100 via-orange-100 to-purple-100 flex items-center justify-center overflow-hidden">
      
      {/* Floating Food Icons */}
      <motion.img
        // src={food1}
        className="absolute w-16 h-16 top-10 left-10"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.img
        // src={food2}
        className="absolute w-20 h-20 bottom-20 right-20"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* SignUp Form */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white rounded-3xl shadow-2xl p-10 w-96 relative z-10"
      >
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center border-b border-gray-300 py-2 focus-within:border-orange-500 transition">
            <FaUserAlt className="text-gray-400 mr-3" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="focus:outline-none w-full text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="flex items-center border-b border-gray-300 py-2 focus-within:border-orange-500 transition">
            <FaEnvelope className="text-gray-400 mr-3" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="focus:outline-none w-full text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="flex items-center border-b border-gray-300 py-2 focus-within:border-orange-500 transition">
            <FaLock className="text-gray-400 mr-3" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="focus:outline-none w-full text-gray-700 placeholder-gray-400"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-xl font-bold mt-4 hover:bg-orange-600 transition duration-300"
          >
            Sign Up
          </motion.button>
        </form>

        <p className="text-center text-gray-500 mt-4">
          Already have an account?{" "}
          <a href="./Login"className="text-orange-500 font-semibold hover:underline">
            Login
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default SignUp;
