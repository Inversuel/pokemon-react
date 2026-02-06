// src/context/ThemeContext.js
import { useState, type ReactNode } from "react";
import { ThemeContext, type ThemeType } from "./ThemeContext";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeType>("light");

  function toggleTheme() {
    if (document.documentElement.dataset["theme"] === "light") {
      setTheme("dark");
      document.documentElement.dataset["theme"] = "dark";
      return;
    }
    document.documentElement.dataset["theme"] = "light";
    setTheme("light");
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
