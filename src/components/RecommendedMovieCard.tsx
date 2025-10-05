import { Link } from "react-router";
import type { MovieCard } from "../schema";

const RecommendedMovieCard = ({
  Genre,
  Poster,
  Rated,
  Title,
  Year,
  imdbID,
  imdbRating,
}: MovieCard) => {
  return (
    <Link
      to={`/movie/${imdbID}`}
      className="col-span-4 lg:col-span-3 flex flex-col gap-4 rounded-xl text-sm/6 text-gray-900 dark:text-gray-50 px-6 lg:p-0 "
    >
      <img
        src={Poster}
        alt={`${Title} movie poster`}
        className="w-full object-cover rounded-t-xl"
        width={69}
        height={102}
      />
      <div className="flex flex-col gap-4">
        <p className="font-semibold lg:text-xl">{Title}</p>
        <p className="italic text-xs">{Genre}</p>
        <p className="italic text-xs">{Year}</p>
      </div>
      <div className="flex items-center gap-4">
        <p>IMDB ratings is:</p>
        <p className="text-xl font-title">{imdbRating}</p>
      </div>
      <div className="flex items-center gap-4">
        <p>Rated:</p>
        <p className="text-xl font-title">{Rated}</p>
      </div>
    </Link>
  );
};

export default RecommendedMovieCard;
