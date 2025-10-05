import type { MovieCard } from "../../schema";

const recommendedMovies: MovieCard[] = [
  {
    Title: "Interstellar",
    Year: "2014",
    Rated: "PG-13",
    Genre: "Adventure, Drama, Sci-Fi",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_SX300.jpg",
    imdbRating: "8.7",
    imdbID: "tt0816692",
  },
  {
    Title: "Edge of Tomorrow",
    Year: "2014",
    Rated: "PG-13",
    Genre: "Action, Adventure, Sci-Fi",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTc5OTk4MTM3M15BMl5BanBnXkFtZTgwODcxNjg3MDE@._V1_SX300.jpg",
    imdbRating: "7.9",
    imdbID: "tt1631867",
  },
  {
    Title: "Knives Out",
    Year: "2019",
    Rated: "PG-13",
    Genre: "Comedy, Crime, Drama",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZDU5ZTRkYmItZjg0Mi00ZTQwLThjMWItNWM3MTMxMzVjZmVjXkEyXkFqcGc@._V1_SX300.jpg",

    imdbRating: "7.9",
    imdbID: "tt8946378",
  },
  {
    Title: "Oppenheimer",
    Year: "2023",
    Rated: "R",
    Genre: "Biography, Drama, History",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_SX300.jpg",
    imdbRating: "8.3",
    imdbID: "tt15398776",
  },
];

export default recommendedMovies;
