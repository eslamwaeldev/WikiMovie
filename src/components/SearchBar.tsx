import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { useDebounce } from "@uidotdev/usehooks";
import { useEffect, useState, type HTMLAttributes } from "react";
import ChevronDownIcon from "../assets/icons/ChevronDownIcon";
import useOMDBSearch from "../hooks/useOMDBSearch";
import type { SearchResults } from "../schema";
import Loading from "./Loading";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

const SearchBar = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);
  const navigate = useNavigate();
  const { data, error, isError, isFetching } = useOMDBSearch(debouncedQuery);

  useEffect(() => {
    if (debouncedQuery !== "") {
      if (isError && error) {
        toast.error(error.message);
      }
    }
  }, [error, isError, debouncedQuery]);

  const navigateToMoviePage = (value: string | null) => {
    if (value) {
      navigate(`/movie/${value}`);
    }
  };

  return (
    <div className={`pt-20 z-50 ${className}`} {...props}>
      <Combobox onChange={navigateToMoviePage} onClose={() => setQuery("")}>
        <div className="relative w-full">
          <ComboboxInput
            className={
              "w-full rounded-lg border-1 border-gray-900  dark:border-gray-50 py-1.5 pr-8 pl-3 text-sm/6 text-gray-900 dark:text-white focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25 h-11"
            }
            displayValue={(movie: SearchResults) => movie.Title}
            onChange={(event) => setQuery(event.target.value)}
          />
          <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
            <ChevronDownIcon className="size-4 fill-white/60 group-data-hover:fill-white" />
          </ComboboxButton>
        </div>

        {!isError && (
          <ComboboxOptions
            anchor="bottom"
            transition
            className={
              "w-(--input-width) z-50 rounded-xl border border-gray-900/5 dark:border-white/5 bg-white dark:bg-gray-600 p-1 "
            }
          >
            {isFetching ? (
              <Loading />
            ) : data ? (
              data.map(({ Poster, Title, Type, Year, imdbID }: SearchResults, index) => (
                <ComboboxOption
                  value={imdbID}
                  key={`${Title} - ${Year} - ${index}`}
                  className="group  rounded-lg px-3 py-1.5 select-none"
                >
                  <Link to={`/movie/${imdbID}`} className="flex items-center gap-2">
                    <img src={Poster} alt={`${Title} movie poster`} width={100} height={150} />
                    <div className="text-sm/6 text-gray-900 dark:text-gray-50 flex flex-col gap-2">
                      <p className="font-semibold">
                        {Title} - {Year}
                      </p>
                      <p className="italic text-xs">
                        {Year} - {Type}
                      </p>
                    </div>
                  </Link>
                </ComboboxOption>
              ))
            ) : (
              <p className="font-title">Couldn't find a result</p>
            )}
          </ComboboxOptions>
        )}
      </Combobox>
    </div>
  );
};

export default SearchBar;
