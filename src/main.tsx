import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App.tsx";
import { ThemeProvider } from "./context/themeContext/ThemeProvider.tsx";
import { QueryProvider } from "./context/queryContext/QueryProvider";
import { PokemonProvider } from "./context/pokemonContext/PokemonProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PokemonProvider>
      <ThemeProvider>
        <QueryProvider>
          <App />
        </QueryProvider>
      </ThemeProvider>
    </PokemonProvider>
  </StrictMode>,
);
