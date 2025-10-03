import React from "react";
import Footer from "./Footer";
import aboutImg from "./pics/about.jpg"; // Replace with your own image

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-100 via-pink-50 to-orange-100 pt-24">
      {/* Header Section */}
      <div className="text-center px-4 mb-12">
        <h1 className="text-5xl font-extrabold text-purple-700 drop-shadow-lg mb-3">
          About MakeYourFood 🍽️
        </h1>
        <p className="text-orange-600 text-lg font-semibold">
          “Cooking is not just about recipes, it's about creating memories.” – Nitin Jangir
        </p>
        <img
          src={aboutImg}
          alt="About Us"
          className="mx-auto mt-6 w-56 rounded-xl shadow-lg border-2 border-purple-300"
        />
      </div>

      {/* Mission Section */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">Our Mission</h2>
        <p className="text-gray-700 text-lg">
          MakeYourFood is dedicated to inspiring home chefs and food lovers alike. 
          We provide easy-to-follow recipes, trending dishes, and cooking tips that make every meal delightful. 
          Our mission is to make cooking fun, simple, and accessible for everyone!
        </p>
      </div>

      {/* Why We Started */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">Why We Started</h2>
        <p className="text-gray-700 text-lg">
          Inspired by the love for food and the joy of creating delicious meals, 
          Nitin Jangir started MakeYourFood to share recipes that anyone can try at home. 
          From desserts to main courses, we believe everyone can cook like a pro with the right guidance.
        </p>
      </div>

      {/* Fun Facts / Connect Section */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 mb-12">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">Connect With Me</h2>
        <p className="text-gray-700 text-lg mb-4">
          Follow my journey and stay updated on the latest recipes and tips!
        </p>
        <div className="flex gap-6 justify-center text-2xl">
          <a
            href="https://www.instagram.com/nitin_jangid09/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 hover:text-pink-700 transition-colors"
          >
            Instagram 📸
          </a>
          <a
            href="https://github.com/nitinjangir279"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-800 hover:text-gray-900 transition-colors"
          >
            GitHub 💻
          </a>
        </div>
      </div>

      {/* Call-to-Action */}
      <div className="text-center mb-12 px-4">
        <p className="text-purple-700 font-semibold text-xl mb-4">
          “Let’s make cooking a delightful experience together!” 🍳
        </p>
        <button
          onClick={() => alert("Thank you for showing interest!")}
          className="bg-orange-500 hover:bg-yellow-400 text-white font-bold px-6 py-2 rounded-full transition-transform hover:scale-110 shadow-lg"
        >
          Join Our Community
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default About;
