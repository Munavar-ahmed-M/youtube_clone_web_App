import React, { useEffect, useState } from "react";
import { YOUTUBE_API } from "../utils/constants";
import VideoCard from "./VideoCard";
import { Link } from "react-router";
function VidoeContainer() {
  const [videoData, setVideoData] = useState(null);
  useEffect(() => {
    getTheVideo();
  }, []);

  const getTheVideo = async () => {
    const data = await fetch(YOUTUBE_API);
    const json = await data.json();
    setVideoData(json);
  };
  return videoData != null ? (
    <div className="flex gap-8 flex-wrap px-10 pt-2">
      {videoData.items.map((video, index) => (
        <Link key={index} to={"/watch?v=" + video.id}>
          <VideoCard snippet={video.snippet} statistics={video.statistics} />
        </Link>
      ))}
    </div>
  ) : (
    <div>Loding...</div>
  );
}

export default VidoeContainer;
