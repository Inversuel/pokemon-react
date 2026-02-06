import usePokemon from "@/hooks/usePokemon";
import PokemonCardItem from "@/components/PokemonCard/PokemonCardItem";
import { useMemo } from "react";
import useQuery from "@/hooks/useQuery";

const PokemonCardContainer = () => {
  const { allPokemon } = usePokemon();
  const { debouncedQuery } = useQuery();

  const filteredPokemon = useMemo(() => {
    if (!debouncedQuery) return null;
    const pokemon = allPokemon
      .filter((p) => p.name.startsWith(debouncedQuery.toLowerCase()))
      .slice(0, 5);
    return pokemon.length > 0 && debouncedQuery ? pokemon : null;
  }, [debouncedQuery, allPokemon]);

  return (
    <section className="pokemon-card-container">
      {filteredPokemon
        ? filteredPokemon.map((pokemon) => (
            <PokemonCardItem key={pokemon.name} pokemon={pokemon} />
          ))
        : debouncedQuery && <p>No pokemon found :(</p>}
    </section>
  );
};

export default PokemonCardContainer;
