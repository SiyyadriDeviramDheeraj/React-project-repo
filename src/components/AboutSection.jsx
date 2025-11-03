import React from "react";

export default function AboutSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 bg-gray-100">
      {/* 🔽 ADD IMAGE HERE */}
      <img
        src="https://source.unsplash.com/random/400x300/?team,office"
        alt="teamwork"
        className="rounded-lg shadow-md mb-4 md:mb-0"
      />

      <div className="max-w-md">
        <h2 className="text-2xl font-bold mb-2">About This Project</h2>
        <p>
          This project demonstrates building a modern UI from Figma using React,
          Tailwind, and API integration.
        </p>
      </div>
    </section>
  );
}
