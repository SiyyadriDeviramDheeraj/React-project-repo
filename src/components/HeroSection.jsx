// 📁 src/components/HeroSection.jsx
import React from "react";

export default function HeroSection() {
  return (
    // 🔽 Add className="hero" here
    <section className="hero flex flex-col md:flex-row items-center justify-between p-8 text-white">
      <div className="max-w-lg">
        <h1 className="text-4xl font-bold mb-4">Welcome to My React Project</h1>
        <p className="mb-4">
          Designed in Figma, built with React, Tailwind, and Shadcn UI.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
          Get Started
        </button>
      </div>

      <img
        src="https://source.unsplash.com/random/500x400/?web,design"
        alt="hero"
        className="rounded-lg shadow-lg mt-6 md:mt-0"
      />
    </section>
  );
}
