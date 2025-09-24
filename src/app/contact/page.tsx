// src/app/contact/page.tsx
"use client";
import React from "react";

const Contact = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-800 text-white flex items-center justify-center px-6">
      <section className="max-w-xl w-full text-center py-20">
        <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
        <p className="text-lg mb-8">
          Have questions or want to collaborate? Get in touch with us today! 📬
        </p>
        <form className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg text-gray-900"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg text-gray-900"
          />
          <textarea
            placeholder="Your Message"
            className="p-3 rounded-lg text-gray-900"
            rows={4}
          />
          <button className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-gray-200 transition">
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
};

export default Contact;
