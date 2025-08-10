import React, { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 p-4 shadow-lg fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-white">
          {/* Brand */}
          <div className="text-3xl font-extrabold tracking-wide select-none cursor-default drop-shadow-lg animate-pulse">
            MyCreativeApp
          </div>

          {/* Desktop menu */}
          <ul className="hidden md:flex space-x-12 font-semibold text-lg">
            {["Home", "Tasks", "Quiz", "Contact"].map((item) => (
              <li
                key={item}
                className="relative cursor-pointer before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-yellow-400 before:transition-all before:duration-300 hover:before:w-full"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Hamburger icon */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Slide-out mobile menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-gradient-to-b from-purple-800 to-pink-700 text-white p-6 transform transition-transform duration-300 ease-in-out z-40
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="mb-8 focus:outline-none"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <ul className="flex flex-col space-y-6 text-xl font-semibold">
          {["Home", "Tasks", "Quiz", "Contact"].map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-yellow-300 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay behind mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
