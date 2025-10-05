const idRequest = async (searchId: string) => {
  const response = await fetch(
    `${import.meta.env.VITE_OMDB_URL}?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${searchId}`
  );
  if (!response.ok) {
    const { Error: serverError } = await response.json();
    const error = new Error(
      `${response.status}, An error has occurred while fetching search results, error: ${serverError}`
    );
    throw error;
  }
  const data = await response.json();
  if (data.Error) {
    const error = new Error(
      `${response.status}, An error has occurred while fetching search results, error: ${data.Error}`
    );
    throw error;
  }
  return data;
};

export default idRequest;
