import { createContext } from "react";

export type QueryContextType = {
  query: string;
  debouncedQuery: string;
  handleQueryChange: (value: string) => void;
};

export const QueryContext = createContext<QueryContextType | undefined>(
  undefined,
);
