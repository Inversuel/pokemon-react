import Close from "@/assets/close.svg?react";
import usePokemon from "@/hooks/usePokemon";
import useQuery from "@/hooks/useQuery";

const QueryInput = () => {
  const { query, handleQueryChange } = useQuery();
  const { isLoading, error } = usePokemon();

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    handleQueryChange(e.target.value);
  }

  function onClearQuery() {
    handleQueryChange("");
  }

  return (
    <section className="query-container">
      <input
        disabled={isLoading || !!error}
        type="text"
        id="query"
        name="query"
        value={query}
        onChange={onChange}
        required
        minLength={2}
        maxLength={30}
        placeholder="Search for your pokemon"
        aria-label="search pokemon"
      />
      <button
        className="clear-query-button"
        onClick={onClearQuery}
        aria-label="Clear search"
      >
        <Close />
      </button>
    </section>
  );
};

export default QueryInput;
