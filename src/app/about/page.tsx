// src/app/about/page.tsx
"use client";
import React from "react";

const About = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white flex items-center justify-center px-6">
      <section className="max-w-2xl text-center py-20">
        <h1 className="text-5xl font-bold mb-6">About Us</h1>
        <p className="text-lg font-light">
          GamerVerse brings together gamers from across the globe. Whether
          you're into esports, casual play, or immersive story modes — this is
          your home. 🎮
        </p>
      </section>
    </main>
  );
};

export default About;
