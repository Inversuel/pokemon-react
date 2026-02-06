import "@/App.scss";
import ThemeButton from "@/components/ThemeButton";
import PokemonCardContainer from "@/components/PokemonCard/PokemonCardContainer";
import usePokemon from "@/hooks/usePokemon";
import QueryInput from "@/components/QueryInput";
import Loading from "@/components/Loading";

// App should:
// 1. have one text input (to query pokemons by name as user types)
// 2. show a list of max 5 pokemons which name starts with a given query
// 3. display pokemon's name and image for each list entry

// css loading error

// List of pokemons: https://pokeapi.co/api/v2/pokemon-form
// Send a final app url to: damian@drygiel.com

const App = () => {
  const { isLoading, error } = usePokemon();

  return (
    <div className="pokemon-app">
      <ThemeButton />
      <h1 className="hero">PokeApp</h1>
      <h3>Start searching now!</h3>
      <QueryInput />
      {isLoading && <Loading />}
      {error && <p className="error">{error}</p>}

      <PokemonCardContainer />
    </div>
  );
};

export default App;
