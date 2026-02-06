import useTheme from "@/hooks/useTheme";
import Moon from "@/assets/moon.svg?react";
import Sun from "@/assets/sun.svg?react";

const ThemeButton = () => {
  const { toggleTheme, theme } = useTheme();
  return (
    <button
      className="theme-button"
      onClick={toggleTheme}
      aria-label="change theme of the website"
    >
      {theme === "dark" ? <Moon /> : <Sun />}
    </button>
  );
};

export default ThemeButton;
