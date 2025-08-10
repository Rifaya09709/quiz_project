import { useState } from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  const [darkMode, setDarkMode] = useState(false);

  const socialLinks = [
    {
      name: "Twitter",
      href: "https://twitter.com",
      icon: (
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.26 4.26 0 001.88-2.36 8.27 8.27 0 01-2.66 1.02A4.14 4.14 0 0016 4a4.18 4.18 0 00-4.18 4.18c0 .33.04.65.1.96A11.82 11.82 0 013 5.15a4.18 4.18 0 001.29 5.57 4.16 4.16 0 01-1.9-.52v.05a4.18 4.18 0 003.35 4.1 4.23 4.23 0 01-1.88.07 4.18 4.18 0 003.9 2.9A8.36 8.36 0 012 19.54 11.79 11.79 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.35-.02-.53A8.3 8.3 0 0022.46 6z" />
      ),
      color: "hover:text-blue-400",
    },
    {
      name: "GitHub",
      href: "https://github.com",
      icon: (
        <path
          fillRule="evenodd"
          d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 007.86 10.93c.58.1.79-.25.79-.56v-2.16c-3.2.69-3.87-1.54-3.87-1.54-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.72 1.27 3.38.97.1-.76.41-1.27.75-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.45.12-3.02 0 0 .97-.31 3.18 1.18a11.04 11.04 0 015.78 0c2.21-1.49 3.18-1.18 3.18-1.18.64 1.57.24 2.73.12 3.02.75.81 1.2 1.84 1.2 3.1 0 4.43-2.68 5.4-5.23 5.7.42.37.8 1.1.8 2.22v3.29c0 .31.21.66.8.55A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"
        />
      ),
      color: "hover:text-gray-900",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <path d="M19 0h-14a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5v-14a5 5 0 00-5-5zm-11 19h-3v-10h3v10zm-1.5-11.3a1.75 1.75 0 110-3.5 1.75 1.75 0 010 3.5zm13.5 11.3h-3v-5.5a1.5 1.5 0 00-3 0v5.5h-3v-10h3v1.6a4.25 4.25 0 017 3.9v4.5z" />
      ),
      color: "hover:text-blue-700",
    },
    // Add more if you want
  ];

  return (
    <footer
      className={`border-t mt-8 ${
        darkMode ? "bg-gray-900 border-gray-700" : "bg-gray-100 border-gray-300"
      } transition-colors duration-300`}
    >
      {/* SVG Wave Divider */}
      <div className="relative -top-8">
        <svg
          className="w-full h-8"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill={darkMode ? "#1a202c" : "#f3f4f6"}
            d="M0,192L80,165.3C160,139,320,85,480,80C640,75,800,117,960,149.3C1120,181,1280,203,1360,213.3L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-6">
          {/* Branding */}
          <div>
            <h2
              className={`text-lg font-bold ${
                darkMode ? "text-white" : "text-gray-800"
              }`}
            >
              MyApp
            </h2>
            <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Helping you stay productive and informed.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col sm:flex-row gap-4 text-sm">
            {["Home", "Tasks", "Quiz", "Contact"].map((link) => (
              <a
                href="#"
                key={link}
                className={`${
                  darkMode ? "text-gray-300" : "text-gray-600"
                } hover:text-blue-500 transition`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Media */}
          <div className="flex space-x-4">
            {socialLinks.map(({ name, href, icon, color }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative group text-gray-600 ${color} transition transform hover:scale-110 hover:shadow-lg`}
                aria-label={name}
              >
                <svg
                  className={`w-5 h-5 ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  {icon}
                </svg>
                {/* Tooltip */}
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded bg-black text-white opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity select-none">
                  {name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="inline-flex items-center px-4 py-2 border border-gray-400 rounded shadow-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            aria-pressed={darkMode}
          >
            {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          </button>
        </div>

        {/* Bottom Section */}
        <div
          className={`mt-6 text-center text-xs ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          © {year} MyApp. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
