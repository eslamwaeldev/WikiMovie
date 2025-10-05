const fetchSearch = async (searchQuery: string) => {
  const response = await fetch(
    `${import.meta.env.VITE_OMDB_URL}?apikey=${
      import.meta.env.VITE_OMDB_API_KEY
    }&s=${searchQuery.replaceAll(" ", "+")}&page=1`
  );
  if (!response.ok) {
    const { Error: serverError } = await response.json();
    const error = new Error(
      `${response.status}, An error has occurred while fetching search results, error: ${serverError}`
    );
    throw error;
  }
  const { Search, Error: serverError } = await response.json();
  if (!Search && serverError) {
    const error = new Error(
      `${response.status}, An error has occurred while fetching search results, error: ${serverError}`
    );
    throw error;
  }
  return Search;
};

export default fetchSearch;
