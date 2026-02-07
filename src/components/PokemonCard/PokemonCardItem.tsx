import type { PokemonListItem } from "@/context/pokemonContext/PokemonProvider";
import { getPokemonImage } from "@/utils/getPokemonImage";

type PokemonCardItemProps = {
  pokemon: PokemonListItem;
};

const PokemonCardItem = ({ pokemon }: PokemonCardItemProps) => {
  return (
    <div className="pokemon-card-item">
      <img src={getPokemonImage(pokemon.url)} alt={`${pokemon.name} picture`} />
      <h3>{pokemon.name}</h3>
    </div>
  );
};

export default PokemonCardItem;
