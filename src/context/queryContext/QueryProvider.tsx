import { useState, useCallback, type ReactNode } from "react";
import { QueryContext, type QueryContextType } from "./QueryContext";
import useDebounce from "@/hooks/useDebounce";

type QueryProviderProps = {
  children: ReactNode;
};

export const QueryProvider = ({ children }: QueryProviderProps) => {
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce(query, 300);

  const handleQueryChange = useCallback((value: string) => {
    setQuery(value);
  }, []);

  const value: QueryContextType = {
    query,
    debouncedQuery,
    handleQueryChange,
  };

  return (
    <QueryContext.Provider value={value}>{children}</QueryContext.Provider>
  );
};
