import Sidebar from "./sidebar/Sidebar";
import Navbar from "./navbar/Navbar";
import TrendingBar from "./trend/TrendingBar";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <div className="pt-12 h-screen w-full flex flex-col md:flex-row md:items-start md:gap-6 xl:gap-8">
        <aside className="hidden min-w-0 md:flex md:flex-[0.8] h-full">
          <Sidebar />
        </aside>

        <main className="hidden min-w-0 md:flex md:flex-2 h-full">
          <Outlet />
        </main>

        <aside className="flex w-full flex-1 md:hidden lg:flex lg:min-w-0 lg:flex-[0.9] h-full">
          <TrendingBar />
        </aside>
      </div>
    </>
  );
};

export default Layout;
