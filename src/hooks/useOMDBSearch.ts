import { useQuery } from "@tanstack/react-query";
import fetchSearch from "../lib/searchRequest";
import type { SearchResults } from "../schema";

export interface Return {
  data: SearchResults[] | undefined;
  isError: boolean;
  error: Error | null;
  isFetching: boolean;
}

const useOMDBSearch = (query: string): Return => {
  const { data, isError, error, isFetching } = useQuery({
    queryKey: ["SearchMovieTitle", query],
    queryFn: async () => {
      const data = await fetchSearch(query);
      return data;
    },
  });
  return { data, isError, error, isFetching };
};

export default useOMDBSearch;
