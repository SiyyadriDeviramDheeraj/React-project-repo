// 📁 src/components/Navbar.jsx
import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md">
      <h1 className="text-2xl font-bold">MySite</h1>
      <div className="space-x-4">
        <button className="hover:text-blue-500">Home</button>
        <button className="hover:text-blue-500">About</button>
        <button className="hover:text-blue-500">Contact</button>
      </div>
    </nav>
  );
}
