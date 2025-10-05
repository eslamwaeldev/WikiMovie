export enum ThemeType {
  light = "light",
  dark = "dark",
}

export type Theme = {
  theme: ThemeType;
  themeController: (theme: ThemeType) => void;
};

export type SearchResults = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export type Ratings = {
  Source: string;
  Value: string;
};

export type MovieCard = {
  Title: string;
  Year: string;
  Rated: string;
  Genre: string;
  Poster: string;
  imdbRating: string;
  imdbID: string;
};

export type Movie = {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Ratings[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
};
