import { useEffect, useState } from "react";

export default function StatsCard({ title, value, description, type, icon }) {
  const typeColors = {
    success: {
      bg: "bg-green-100 text-green-800 border-green-300",
      borderGlow: "green-400",
    },
    warning: {
      bg: "bg-yellow-100 text-yellow-800 border-yellow-300",
      borderGlow: "yellow-400",
    },
    danger: {
      bg: "bg-red-100 text-red-800 border-red-300",
      borderGlow: "red-400",
    },
    info: {
      bg: "bg-blue-100 text-blue-800 border-blue-300",
      borderGlow: "blue-400",
    },
    default: {
      bg: "bg-gray-100 text-gray-800 border-gray-300",
      borderGlow: "gray-400",
    },
  };

  const colors = typeColors[type] || typeColors.default;

  // Animate count up
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (typeof value !== "number") {
      setCount(value);
      return;
    }
    let start = 0;
    const end = value;
    const duration = 1000;
    const increment = Math.max(1, Math.floor(end / (duration / 20)));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(start);
    }, 20);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div
      className={`p-5 rounded-lg shadow border ${colors.bg} ${colors.borderGlow} border-2 relative
      transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer`}
      style={{
        boxShadow: `0 0 10px 2px var(--tw-${colors.borderGlow})`,
        animation: `glow 3s ease-in-out infinite alternate`,
      }}
    >
      <style>{`
        @keyframes glow {
          0% {
            box-shadow: 0 0 5px 0px rgba(0,0,0,0);
          }
          100% {
            box-shadow: 0 0 10px 5px var(--tw-${colors.borderGlow});
          }
      `}</style>

      <div className="flex items-center space-x-4">
        {icon && (
          <div className="text-4xl text-current opacity-0 animate-fadeIn">
            {icon}
          </div>
        )}
        <div>
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-3xl font-extrabold">{count}</p>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease forwards;
        }
      `}</style>
    </div>
  );
}
