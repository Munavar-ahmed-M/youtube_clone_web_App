function VideoCard({ snippet, statistics }) {
  const { title, channelTitle, thumbnails } = snippet;
  const { viewCount } = statistics;
  return (
    <div className=" w-64 shadow flex flex-col justify-between">
      <img className="rounded-xl" src={thumbnails.medium.url}></img>
      <div className="font-bold text-md">
        {title.length > 40 ? title.slice(0, 40) + "..." : title}
      </div>
      <div>
        <div>{channelTitle}</div>
        <div>
          {viewCount > 1000000
            ? Math.floor(viewCount / 1000000) + "M"
            : viewCount > 100000
            ? Math.floor(viewCount / 1000) + "K"
            : viewCount}{" "}
          views
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
