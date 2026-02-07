import { useEffect, useState, type ReactNode } from "react";
import { PokemonContext } from "./PokemonContext";

export type PokemonListItem = {
  name: string;
  url: string;
};

export const PokemonProvider = ({ children }: { children: ReactNode }) => {
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const res = await fetch(import.meta.env.VITE_POKEAPI);
        const data = await res.json();
        const sortedPokemon = data.results.sort(
          (a: PokemonListItem, b: PokemonListItem) =>
            a.name.localeCompare(b.name),
        );
        setAllPokemon(sortedPokemon);
      } catch (err) {
        console.error(err instanceof Error ? err.message : err);

        setError("Failed to fetch pokemon");
      } finally {
        setIsLoading(false);
      }
    };
    fetchPokemon();
  }, []);

  return (
    <PokemonContext.Provider value={{ allPokemon, isLoading, error, setError }}>
      {children}
    </PokemonContext.Provider>
  );
};
