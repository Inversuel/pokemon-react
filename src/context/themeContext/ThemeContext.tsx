import { createContext } from "react";

export type ThemeType = "dark" | "light";

export type ThemeContextType = {
  theme: ThemeType;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: function (): void {
    throw new Error("Function not implemented.");
  },
});
