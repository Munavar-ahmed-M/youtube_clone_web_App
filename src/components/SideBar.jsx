import { useSelector } from "react-redux";
import { Link } from "react-router";
import { useLocation } from "react-router";
function SideBar() {
  const toogleMenu = useSelector((store) => store.menu.toogleMenu);
  const currentPath = useLocation();
  const cssForContainer = " shadow-sm col-span-1 w-50  bg-white h-lvh ";

  // const links = [
  //   "home",
  //   "Shorts",
  //   "Subscriptions",
  //   "history",
  //   "playlist",
  //   "your videos",
  //   "watch later",
  // ];
  return toogleMenu ? (
    <div
      className={
        currentPath.pathname == "/"
          ? cssForContainer
          : cssForContainer + " fixed"
      }
      id="sidebar"
    >
      <ul className="pl-4  py-4  flex flex-col gap-1 font-bold text-gray-700">
        <Link to={"/"}>
          <li>Home</li>
        </Link>
        <li>Shorts</li>
        <li>Subscriptions</li>
      </ul>
      <hr className="text-gray-200"></hr>
      <ul className="pl-4 py-4 w-15 flex flex-col gap-1  ">
        <li className="text-gray-700 font-bold">You {">"}</li>
        <li>History</li>
        <li>Playlist</li>
        <li>Your Videos</li>
        <li>Your Courses</li>
        <li>Watch Later</li>
        <li>Liked Videos</li>
        <li>Downloads</li>
      </ul>
      <hr className="text-gray-200"></hr>
      <ul className="pl-4 py-4  flex flex-col gap-1">
        <li className="text-gray-700 font-bold">Subscriptions {">"}</li>
      </ul>
    </div>
  ) : (
    ""
  );
}

export default SideBar;
