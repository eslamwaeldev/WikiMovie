import { useQuery } from "@tanstack/react-query";
import idRequest from "../lib/idRequest";
import type { Movie } from "../schema";

export interface Return {
  data: Movie | undefined;
  isError: boolean;
  error: Error | null;
  isFetching: boolean;
}

const useOMDBId = (movieId: string): Return => {
  const { data, isError, error, isFetching } = useQuery({
    queryKey: ["SearchMovieTitle", movieId],
    queryFn: async () => {
      const data = await idRequest(movieId);
      return data;
    },
  });
  return { data, isError, error, isFetching };
};

export default useOMDBId;
