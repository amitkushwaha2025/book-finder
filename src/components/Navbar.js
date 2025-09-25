import React from "react";

export default function Navbar({ onHome, onFavorites }) {
  return (
    <nav className="bg-indigo-600 text-white p-4 shadow-md flex justify-between items-center flex-wrap sticky top-0 z-50">
      <h1 className="font-bold text-xl flex items-center gap-2">📚 Book Finder</h1>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={onHome}
          className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-200 mt-2 md:mt-0"
        >
          Home
        </button>

        <button
          onClick={onFavorites}
          className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-200 mt-2 md:mt-0"
        >
          My Library
        </button>
      </div>
    </nav>
  );
}
