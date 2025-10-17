import React, { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/menuSlice";
import { useSearchParams } from "react-router";
import CommandsContainer from "./CommandsContainer";

import LiveChat from "./LiveChat";
function WatchPage() {
  const dispatch = useDispatch();
  const scroll = useRef();
  useEffect(() => {
    dispatch(closeMenu());
  }, []);
  const [searchparam] = useSearchParams();

  useEffect(() => {
    const scrollTop = scroll.current;
    scrollTop.scrollIntoView();
  }, []);
  return (
    <>
      <div className=" flex justify-start col-span-10 px-10 py-5 " ref={scroll}>
        <div className=" w-full ">
          <iframe
            width="900"
            height="500"
            src={"https://www.youtube.com/embed/" + searchparam.get("v")}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
          <CommandsContainer />
        </div>
        <LiveChat />
      </div>
    </>
  );
}

export default WatchPage;
