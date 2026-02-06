import { useEffect, useState } from "react";

export type PokemonListItem = {
  name: string;
  url: string;
};

const usePokemon = () => {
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

  return {
    allPokemon,
    isLoading,
    error,
    setError,
  };
};

export default usePokemon;
