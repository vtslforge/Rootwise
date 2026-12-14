import { NavLink } from "react-router";

const Sidebar = () => {
  return (
    <div className="h-full flex-1 bg-amber-400 md:min-w-0 hidden md:flex">
      <p>Sidebar</p>
      <NavLink to={"/post"}>
        <button className=" h-fit">Create post</button>
      </NavLink>
    </div>
  );
};

export default Sidebar;
