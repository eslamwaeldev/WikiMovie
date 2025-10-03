import { createBrowserRouter } from "react-router";
import { DefaultLayout, ErrorPage, HomePage } from "./dynamicLoader";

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
    ],
  },
]);

export default router;
