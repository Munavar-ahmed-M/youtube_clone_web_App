import React, { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaSearch } from "react-icons/fa";
import { RxAvatar } from "react-icons/rx";
import { FaBell } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { saveSuggestion } from "../utils/searchSlice";
import { toogleMenu } from "../utils/menuSlice";
import { Link } from "react-router";
import { YOUTUBE_SUGGESTION_API } from "../utils/constants";
import { useSelector } from "react-redux";

function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestion, setSuggestion] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const storedSuggestion = useSelector((store) => store.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (storedSuggestion[searchQuery]) {
        setSuggestion(storedSuggestion[searchQuery]);
      } else {
        getSuggestions();
      }
    }, 200);
    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);
  const getSuggestions = async () => {
    const data = await fetch(YOUTUBE_SUGGESTION_API + searchQuery);
    const json = await data.json();
    setSuggestion(json[1]);
    dispatch(
      saveSuggestion({
        [searchQuery]: json[1],
      })
    );
  };
  const dispatch = useDispatch();
  const handleMenu = () => {
    dispatch(toogleMenu());
  };
  return (
    <div className="p-4  grid grid-flow-col shadow-md sticky top-0 z-50 bg-white w-full">
      <div className="flex items-center gap-8">
        <div className="cursor-pointer" onClick={handleMenu}>
          <GiHamburgerMenu size={22} />
        </div>
        <Link to={"/"}>
          <div className="w-18 select-none">
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Logo_of_YouTube_%282015-2017%29.svg"></img>
          </div>
        </Link>
      </div>
      <div className="h-10 ">
        <div className="flex w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-5 focus:outline-blue-500 w-full  border border-gray-200 rounded-l-full"
            onFocus={() => setShowSuggestion(true)}
            onBlur={() => setShowSuggestion(false)}
          ></input>
          <button className="p-2 px-5  border border-gray-200 rounded-r-full">
            <FaSearch color="gray" size={18} />
          </button>
        </div>
        {showSuggestion && (
          <div className="sticky bg-white  mt-2 shadow-md rounded-lg ">
            <ul>
              {suggestion.map((el) => {
                return (
                  <li className="flex items-center gap-2 hover:bg-gray-200 py-2 px-4 rounded-sm">
                    <FaSearch color="gray" size={15} />
                    {el}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
      <div className="px-2 flex justify-end items-center">
        <div className="px-5">
          <FaBell color="dark-gray" size={24} />
        </div>
        <RxAvatar color="gray" size={34} />
      </div>
    </div>
  );
}

export default Header;
