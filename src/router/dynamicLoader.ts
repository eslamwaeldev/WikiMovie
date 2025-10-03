import { lazy } from "react";
import ComponentsLoader from "../components/ComponentsLoader";

//Layouts
export const DefaultLayout = ComponentsLoader(lazy(() => import("../layouts/DefaultLayout")));

//Pages
export const ErrorPage = ComponentsLoader(lazy(() => import("../pages/ErrorPage")));
export const HomePage = ComponentsLoader(lazy(() => import("../pages/HomePage")));
