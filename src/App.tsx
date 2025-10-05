import { RouterProvider } from "react-router";
import router from "./router/Router";
import "./index.css";
import { HelmetProvider } from "react-helmet-async";
import ThemeContextProvider from "./context/ThemeContextProvider";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./lib/queryClinet";

function App() {
  return (
    <HelmetProvider>
      <ThemeContextProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </ThemeContextProvider>
    </HelmetProvider>
  );
}

export default App;
