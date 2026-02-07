import { PokemonContext } from "@/context/pokemonContext/PokemonContext";
import { useContext } from "react";

const usePokemon = () => {
  const context = useContext(PokemonContext);
  if (!context) {
    throw new Error("usePokemonContext must be used within PokemonProvider");
  }
  return context;
};

export default usePokemon;
