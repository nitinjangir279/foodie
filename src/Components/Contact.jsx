import React from "react";
import Footer from "./Footer";
import { FaEnvelope, FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-100 via-pink-50 to-purple-100 pt-24 relative overflow-hidden">
      {/* Animated Food Icons */}
      <div className="absolute top-10 left-5 animate-bounce-slow text-4xl">🍕</div>
      <div className="absolute top-32 right-10 animate-bounce-slow text-5xl">🍔</div>
      <div className="absolute bottom-20 left-20 animate-bounce-slow text-4xl">🍰</div>
      <div className="absolute bottom-10 right-5 animate-bounce-slow text-3xl">🍩</div>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8 relative z-10">
        <h1 className="text-4xl font-extrabold text-purple-700 text-center mb-6">
          Contact Us 📬
        </h1>
        <p className="text-gray-700 text-lg mb-6 text-center">
          We'd love to hear from you! Drop us a message or send an email at:
        </p>

        <div className="flex justify-center items-center gap-3 mb-8">
          <FaEnvelope className="text-orange-500 text-2xl" />
          <a
            href="mailto:localemail0115@gmail.com"
            className="text-purple-700 text-lg font-semibold hover:text-orange-500 transition-colors"
          >
            localemail0115@gmail.com
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for contacting us! We'll get back to you soon.");
          }}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
          />
          <textarea
            placeholder="Your Message"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            rows={4}
          />
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-yellow-400 text-white font-bold py-2 rounded-full flex justify-center items-center gap-2 transition-transform hover:scale-105 shadow-lg"
          >
            <FaPaperPlane /> Send Message
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
