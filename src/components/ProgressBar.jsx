import { useEffect, useState } from "react";

export default function ProgressBar({ current, total }) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  const percentage = Math.round((current / total) * 100);

  // Animate the progress fill smoothly on percentage change
  useEffect(() => {
    let start = 0;
    const duration = 800; // ms
    const increment = percentage / (duration / 16); // approx 60fps

    const animate = () => {
      start += increment;
      if (start < percentage) {
        setAnimatedPercentage(start);
        requestAnimationFrame(animate);
      } else {
        setAnimatedPercentage(percentage);
      }
    };

    animate();
  }, [percentage]);

  // Dynamic gradient based on progress
  const gradientColor =
    percentage >= 70
      ? "from-green-400 via-green-500 to-green-600"
      : percentage >= 40
      ? "from-yellow-400 via-yellow-500 to-yellow-600"
      : "from-red-400 via-red-500 to-red-600";

  return (
    <div className="w-full mb-6">
      {/* Label */}
      <div className="flex justify-between mb-2 select-none">
        <span className="text-sm font-semibold text-gray-800 tracking-wide">Progress</span>
        <span className="text-sm font-semibold text-gray-800 tracking-wide">
          {current} / {total}
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full bg-gray-300 rounded-full h-6 overflow-hidden shadow-inner relative">
        {/* Animated striped progress fill */}
        <div
          className={`h-6 rounded-full bg-gradient-to-r ${gradientColor} animate-stripes`}
          style={{ width: `${animatedPercentage}%`, transition: "width 0.3s ease-out" }}
          role="progressbar"
          aria-valuenow={Math.floor(animatedPercentage)}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          {/* Glow effect */}
          <div className="absolute top-0 left-0 h-6 w-full rounded-full opacity-70 blur-xl bg-white animate-pulse"></div>
        </div>
      </div>

      {/* Percentage Label */}
      <div className="mt-1 text-xs font-mono text-gray-600 text-right tracking-wider select-none">
        {Math.floor(animatedPercentage)}%
      </div>
  </div>
  );
}
