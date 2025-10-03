import { RouterProvider } from "react-router";
import router from "./router/Router";
import "./index.css";
import { HelmetProvider } from "react-helmet-async";

function App() {
  return (
    <main>
      <HelmetProvider>
        <RouterProvider router={router} />
      </HelmetProvider>
    </main>
  );
}

export default App;
