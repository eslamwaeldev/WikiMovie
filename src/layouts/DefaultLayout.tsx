import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import { Toaster } from "react-hot-toast";

const DefaultLayout = () => {
  return (
    <>
      <div
        id="default-layout"
        className="w-full h-full min-h-screen flex flex-col justify-center max-w-[2560px] place-self-center dark:bg-gray-600"
      >
        <Navbar />
        <div id="outlet-wrapper" className="flex-1 h-full min-h-full w-full">
          <Outlet />
        </div>
      </div>
      <Toaster />
    </>
  );
};

export default DefaultLayout;
