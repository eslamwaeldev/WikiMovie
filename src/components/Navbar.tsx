import { NavLink } from "react-router";
import ThemeButton from "./ThemeButton";

const Navbar = () => {
  return (
    <nav
      className={`bg-white text-gray-900  dark:bg-gray-600 dark:text-gray-50 relative
       min-w-full w-full flex justify-center items-center border-b-2 border-gray-200 dark:border-gray-700 p-6 lg:py-2 `}
    >
      <NavLink to={`/`}>
        <h4 className={` text-gray-700 dark:text-gray-50 font-title text-5xl`}>MovieWiki</h4>
      </NavLink>
      <div className=" justify-self-end  absolute right-0 pr-6 lg:pr-20">
        <ThemeButton />
      </div>
    </nav>
  );
};

export default Navbar;
