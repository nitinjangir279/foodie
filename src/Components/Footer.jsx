import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-orange-200 via-pink-200 to-purple-200 text-gray-800 py-12 mt-10 shadow-xl">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Branding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-left flex flex-col justify-center"
        >
          <h1 className="text-3xl font-extrabold text-orange-600 mb-4">
            🍰 Foodie
          </h1>
          <p className="text-gray-700 text-base leading-relaxed">
            Your go-to place for yummy recipes! 😋  
            Bringing sweetness & happiness to your kitchen every day.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <h2 className="font-semibold text-xl text-purple-600 mb-4 text-center">
            Quick Links
          </h2>
          <ul className="grid grid-cols-2 gap-3 text-lg text-center">
            <li className="hover:text-orange-600 transition-all cursor-pointer">🌟 Home</li>
            <li className="hover:text-orange-600 transition-all cursor-pointer">🍴 Recipes</li>
            <li className="hover:text-orange-600 transition-all cursor-pointer">📝 Reviews</li>
            <li className="hover:text-orange-600 transition-all cursor-pointer">📞 Contact</li>
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <h2 className="font-semibold text-xl text-pink-600 mb-4 text-center">
            Follow Me
          </h2>
          <div className="flex flex-col gap-3 items-center">
            <a
              href="https://www.instagram.com/nitin_jangid09"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-all flex items-center gap-2 text-lg hover:translate-x-1"
            >
              📸 Instagram
            </a>
            <a
              href="https://github.com/nitinjangir279"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-600 transition-all flex items-center gap-2 text-lg hover:translate-x-1"
            >
              💻 GitHub
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stylish Line */}
      <div className="relative max-w-7xl mx-auto px-8 mt-10">
        <div className="h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
      </div>

      {/* Thought Line */}
      <motion.div
        className="mt-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <p className="italic text-lg text-gray-600">
          “Good food is the foundation of genuine happiness.” 🍕✨
        </p>
      </motion.div>

      {/* Copyright */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="text-gray-700 text-sm tracking-wide">
          © {new Date().getFullYear()}{" "}
          <span className="font-bold text-gray-900">Nitin Jangir</span>.  
          <span className="italic text-pink-600"> Crafted with 💖 & Passion</span>
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
