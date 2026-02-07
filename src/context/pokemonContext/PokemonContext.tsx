import { createContext } from "react";
import type { PokemonListItem } from "./PokemonProvider";

type PokemonContextType = {
  allPokemon: PokemonListItem[];
  isLoading: boolean;
  error: string | null;
  setError: (error: string | null) => void;
};

export const PokemonContext = createContext<PokemonContextType | undefined>(
  undefined,
);
