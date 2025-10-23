import { Avatar } from "primereact/avatar";
import { useRef, useState } from "react";

const MultimediaMessage = ({ mediaType, userType }) => {
  const [pinned, setPinned] = useState(false);
  const [play, setPlay] = useState(false)

  const videoRef = useRef(null);

  const handleVideoClick = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlay(true)
    } else {
      videoRef.current.pause();
      setPlay(false)
    }
  };

 

  const mediaTemplate = (mediaType) => {
    if (mediaType === "video") {
      return (
        <div className="media border border-page-grey rounded-[5px] relative">
          <video className="w-full h-auto cursor-pointer"
          onClick={handleVideoClick}
          ref={videoRef}
          controls={play}
          >
            <source src="/videos/sample.mp4" type="video/mp4" />
          </video>
          <span className={`${play ? 'hidden ':'block'} absolute top-[50%] left-[50%] size-[60px] translate-x-[-50%] translate-y-[-50%] pointer-events-none`}><img src="/images/icons/play-button.svg"  /></span>
        </div>
      );
    } else if (mediaType === "image") {
      return (
        <div className="media border border-page-grey rounded-[5px]">
          <img
            src="/images/pages/post2.jpg"
            className="w-full h-auto rounded-[5px]"
          />
        </div>
      );
    } else {
      return (
        <div className="flex gap-2.5 p-2.5 bg-page-grey rounded-[5px]  items-center min-w-[280px]">
          <div className=" bg-white shrink-0 border border-[#0000000D] rounded-[3px] p-2">
            <img src="/images/icons/docs-icon.svg" alt="docs icon" />
          </div>
          <div>
            <p className="text-[15px] font-medium text-secondary-text">
              Health Report.pdf
            </p>
            <p className="text-[13px] text-color-grey leading-[20px] tracking-tight flex items-center">
              2MB
            </p>
          </div>
          <span className="ml-auto mr-2.5">
            <img src="/images/icons/download.svg" alt="docs icon" />
          </span>
        </div>
      );
    }
  };

  return (
    <div className={`${
      userType === "sender"
        ? "message-col space-y-3 sm:max-w-[70%] ml-auto"
        : "flex items-start gap-[13px] sm:max-w-[70%] mr-auto"
    }`}>
      {userType !== "sender" && (
        <Avatar
          image="/images/avatars/avatar.png"
          shape="circle"
          className="shrink-0 w-[30px] h-[30px]"
        />
      )}
      <div className={userType !== "sender" && "message-col space-y-3"}>
      <div className="messageBox group">
        <div className={`${
              userType === "sender" && "flex-row-reverse"
            } text-right flex  items-center gap-4 relative`}>
          {mediaTemplate(mediaType)}

          <div className="invisible group-hover:visible shrink-0 flex gap-[10px]">
            <button
              type="button"
              className="rounded-full bg-border-grey size-6 flex items-center justify-center "
            >
              <img src="/images/icons/delete-dark.svg" alt="" />
            </button>
            <button
              type="button"
              className="rounded-full bg-border-grey size-6 flex items-center justify-center"
              onClick={() => setPinned((prev) => !prev)}
            >
              <img
                src={
                  pinned
                    ? "/images/icons/pin-filled.svg"
                    : "/images/icons/pin-dark.svg"
                }
              />
            </button>
          </div>
        </div>

        <div className={`flex mt-1 justify-end ${userType !== 'sender' && 'flex-row-reverse'}`}>
          {pinned && (
            <span className="mr-1">
              <img src="/images/icons/pin-message.svg" />
            </span>
          )}
          <span className="text-xs text-color-grey py-[1px]">08:21</span>
        </div>
      </div>
      </div>
    </div>
  );
};

export default MultimediaMessage;
