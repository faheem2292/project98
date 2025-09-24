// src/app/page.tsx
"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white flex flex-col items-center px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl py-20">
        <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg">
          Welcome to GamerVerse 🎮
        </h1>
        <p className="text-lg mb-8 font-light">
          Your ultimate destination for gaming, esports, and endless fun. 🚀
        </p>
        <img
          src="jjj.jpg"
          alt="Gaming Setup"
          className="rounded-2xl shadow-2xl border-4 border-white/30 mx-auto mb-10"
        />
        <button className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-gray-200 transition">
          Get Started
        </button>
      </section>

    
      <section className="w-full max-w-6xl grid md:grid-cols-3 gap-8 py-20">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-4">🎯 Multiplayer Battles</h2>
          <p className="text-sm text-gray-200">
            Compete with players worldwide and prove your skills in epic
            multiplayer matches.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-4">🏆 Esports Tournaments</h2>
          <p className="text-sm text-gray-200">
            Join the hottest esports tournaments and cheer for your favorite
            teams.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-4">🌌 Story Mode</h2>
          <p className="text-sm text-gray-200">
            Experience immersive storylines that take you on unforgettable
            adventures.
          </p>
        </div>
      </section>

     
      <section className="text-center py-20">
        <h2 className="text-4xl font-extrabold mb-6">
          Ready to Level Up Your Game? 🚀
        </h2>
        <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-4 rounded-full shadow-xl transition">
          Join Now
        </button>
      </section>
    </main>
  );
};

export default Home;
