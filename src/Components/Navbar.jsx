import React, { useState } from "react";
import logo from "./logo.png";
import { Navigate, NavLink } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation menu items
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Restaurants", path: "/restaurants" },
    { name: "Recipes", path: "/recipes" },
    { name: "Reviews", path: "/review" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  // 🧠 Handle Search Function
  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      setMessage("Please type something to search 🍕");
    } else {
      setMessage(
        "🔍 Sorry, we’re not able to perform your search right now. Please try again later 🍽️"
      );
    }
    setTimeout(() => setMessage(""), 4000);
  };

  // 👨‍💼 Admin Login Handler
  const navigate = useNavigate();
 const handleAdminClick = () => {
  navigate("/admin");
};

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 backdrop-blur-lg shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center space-x-2">
              <img
                src={logo}
                alt="Logo"
                className="h-12 w-12 rounded-full shadow-md border-2 border-white"
              />
              <span className="text-white font-extrabold text-2xl tracking-wide">
                Foodie
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-white text-lg font-medium relative group ${
                      isActive ? "text-yellow-300" : ""
                    }`
                  }
                >
                  {link.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
                </NavLink>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Search Box */}
              <div className="relative flex items-center">
                <span className="absolute left-3 text-gray-300">🔍</span>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 border border-white/30 rounded-full bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition"
                />
                <button
                  onClick={handleSearch}
                  className="ml-2 px-3 py-1 bg-yellow-400 text-purple-900 rounded-full font-semibold hover:bg-yellow-300 transition duration-300"
                >
                  Search
                </button>
              </div>

              {/* Admin Login Button */}
              <button
                onClick={handleAdminClick}
                className="p-2 text-white hover:text-yellow-300 hover:bg-white/20 rounded-full transition"
                title="Admin Login"
              >
                👤
              </button>

              {/* Sign Up Button */}
              <NavLink
                to="/signup"
                className="px-4 py-2 bg-yellow-400 text-purple-900 font-semibold rounded-full hover:bg-yellow-300 transition duration-300 shadow-md"
              >
                Sign Up
              </NavLink>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-white hover:text-yellow-300 hover:bg-white/20 rounded-md transition"
              >
                {isMenuOpen ? "✖️" : "☰"}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-white/30 bg-gradient-to-b from-purple-500 to-pink-500">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-base font-medium text-white hover:text-yellow-300 hover:bg-white/10 rounded-md transition"
                  >
                    {link.name}
                  </NavLink>
                ))}

                {/* Mobile Search */}
                <div className="pt-4 border-t border-white/30 px-3 space-y-3">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-200">
                      🔍
                    </span>
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 w-full border border-white/30 rounded-full bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                    />
                    <button
                      onClick={() => {
                        handleSearch();
                        setIsMenuOpen(false);
                      }}
                      className="mt-2 w-full bg-yellow-400 text-purple-900 font-semibold rounded-full py-2 hover:bg-yellow-300 transition"
                    >
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Message display */}
      {message && (
        <p className="text-center text-yellow-200 bg-purple-700 py-2 mt-20 text-lg font-semibold rounded-lg shadow-lg w-fit mx-auto px-6 animate-bounce">
          {message}
        </p>
      )}
    </>
  );
};

export default Navbar;
