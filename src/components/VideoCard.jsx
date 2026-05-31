import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import { formatDuration, formatViews } from "../helper/Index";

const VideoCard = ({ data }) => {
    const [videoPlaying, setVideoPlaying] = useState(false);
    const [videoLoaded, setVideoLoaded] = useState(false);
    const videoRef = useRef(null);
    
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
 
        if (videoPlaying) {
            video.currentTime = 0;
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    }, [videoPlaying]);

    return (
        <div
            className="flex flex-col gap-2 p-2 box-border"
            onMouseEnter={() => setVideoPlaying(true)}
            onMouseLeave={() => setVideoPlaying(false)}
        >
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black">

                <img
                    src={data?.thumbnailUrl}
                    alt={data?.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                        videoPlaying && videoLoaded ? "opacity-0" : "opacity-100"
                    }`}
                />

               
                <video
                    ref={videoRef}
                    src={data?.videoUrl}
                    muted
                    playsInline
                    preload="none"
                    onCanPlay={() => setVideoLoaded(true)}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                        videoPlaying && videoLoaded ? "opacity-100" : "opacity-0"
                    }`}
                />

               
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">
                    {formatDuration(data?.duration)}
                </div>
            </div>

            
            <div className="flex gap-3">
                <img
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                    src={data?.channel?.profileUrl}
                    alt="channel"
                />

                <div className="flex flex-col">
                    <span className="font-semibold line-clamp-2">
                        {data?.title}
                    </span>
                    <span className="text-sm text-gray-500">
                        {data?.channel?.name}
                    </span>
                    <span className="text-sm text-gray-500">
                        {formatViews(data?.views)} •{" "}
                        {moment(data?.postedAt).fromNow()}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default React.memo(VideoCard);