import React, { useEffect, useState } from "react";
import LightButton from "../../assets/website/light-mode-button.png";
import DarkButton from "../../assets/website/dark-mode-button.png";

const DarkMode = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="relative flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12"
    >
      {/* Light Icon */}
      <img
        src={LightButton}
        alt="Light Mode"
        className={`absolute w-8 sm:w-10 lg:w-12 transition-all duration-300 ${
          theme === "light"
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-180 scale-0 opacity-0"
        }`}
      />

      {/* Dark Icon */}
      <img
        src={DarkButton}
        alt="Dark Mode"
        className={`absolute w-8 sm:w-10 lg:w-12 transition-all duration-300 ${
          theme === "dark"
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-180 scale-0 opacity-0"
        }`}
      />
    </button>
  );
};

export default DarkMode;
