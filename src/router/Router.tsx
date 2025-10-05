import { createBrowserRouter } from "react-router";
import { DefaultLayout, ErrorPage, HomePage, MoviePage } from "./dynamicLoader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/movie/:movieId",
        element: <MoviePage />,
      },
    ],
  },
]);

export default router;
