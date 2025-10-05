import recommendedMovies from "../assets/data/recommendedMovies";
import RecommendedMovieCard from "../components/RecommendedMovieCard";
import SearchBar from "../components/SearchBar";

const HomePage = () => {
  return (
    <main
      id="home-page"
      className="w-full  h-full min-h-full bg-white text-gray-900  dark:bg-gray-600 dark:text-gray-50 px-6 lg:px-20 flex flex-col gap-20"
    >
      <div className="w-full grid grid-cols-4 lg:grid-cols-12 gap-4 lg:gap-8">
        <SearchBar className="col-span-4 lg:col-span-8 lg:col-start-3 w-full" />
      </div>

      <div className="flex flex-col gap-6 pb-20 items-center">
        <h1 className="text-2xl lg:text-4xl font-semibold">Movies we recommend</h1>
        <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-8">
          {recommendedMovies.map((movie) => (
            <RecommendedMovieCard key={`${movie.imdbID}`} {...movie} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default HomePage;
