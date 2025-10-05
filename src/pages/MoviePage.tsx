import { useEffect } from "react";
import toast from "react-hot-toast";
import { Navigate, useParams } from "react-router";
import StarIcon from "../assets/icons/StarIcon";
import TrophyIcon from "../assets/icons/TrophyIcon";
import InfoEntry from "../components/InfoEntry";
import Loading from "../components/Loading";
import useOMDBId from "../hooks/useOMDBId";

const MoviePage = () => {
  const { movieId } = useParams();
  const { data, error, isError, isFetching } = useOMDBId(movieId?.toString() ?? "");

  useEffect(() => {
    if (isError && error) {
      toast.error(error.message);
    }
  }, [error, isError]);

  return (
    <main
      id="movie-page"
      className="w-full h-full min-h-full bg-white text-gray-900  dark:bg-gray-600 dark:text-gray-50 p-6 lg:p-20 flex flex-col gap-20"
    >
      {isFetching ? (
        <Loading />
      ) : data ? (
        <div className="grid grid-cols-4 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-x-8 lg:gap-y-4">
          <img
            src={data.Poster}
            alt={`${data.Title} movie poster`}
            className="col-span-2 lg:col-span-3 col-start-2 lg:col-start-3"
            width={300}
            height={400}
            loading="lazy"
          />
          <div className="grid grid-cols-subgrid gap-y-2 col-span-4 lg:col-start-6 lg:col-span-6">
            <div className="flex flex-col col-span-full">
              <h1 className="font-title text-xl lg:text-7xl font-bold">{data.Title}</h1>
              <p className="font-light italic">{data.Genre}</p>
            </div>

            <div className="grid grid-cols-subgrid col-span-full">
              <div className="col-span-4 lg:col-span-3  flex gap-2 items-center">
                <StarIcon />
                <InfoEntry desc="IMDB rating" value={data.imdbRating} />
              </div>
              {data.Ratings.map(({ Source, Value }, index) => (
                <div
                  key={`${index}- ${Source}`}
                  className="col-span-4 lg:col-span-3 flex gap-2 items-center "
                >
                  <StarIcon />
                  <InfoEntry desc={`${Source} rating`} value={Value} />
                </div>
              ))}
            </div>
            <div className="col-span-full">
              <p>{data.Plot}</p>
            </div>
            <div className="col-span-full grid grid-cols-subgrid ">
              <div className="col-span-2 lg:col-span-3">
                <p>Rated</p>
                <p className="font-title text-xl">{data.Rated}</p>
              </div>
              <div className="col-span-2 lg:col-span-3">
                <p>Run Time</p>
                <p className="font-title text-xl">{data.Runtime}</p>
              </div>
            </div>
            <div className="col-span-full flex gap-2">
              <p>Actors: </p>
              <p>{data.Actors}</p>
            </div>
            <div className="col-span-full flex gap-2">
              <p>Writers:</p>
              <p>{data.Writer}</p>
            </div>
            <div className="col-span-full flex gap-2">
              <TrophyIcon />
              <p>Awards: </p>
              <p>{data.Awards}</p>
            </div>
          </div>
        </div>
      ) : (
        <Navigate to={`/404`} />
      )}
    </main>
  );
};

export default MoviePage;
