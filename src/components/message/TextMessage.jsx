import { Avatar } from "primereact/avatar";
import { useState } from "react";

const TextMessage = ({ userType }) => {
  const [pinned, setPinned] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div
      className={`${
        userType === "sender"
          ? "message-col space-y-3 sm:max-w-[70%] ml-auto"
          : "flex items-start gap-[13px] sm:max-w-[70%] mr-auto"
      }`}
    >
      {userType !== "sender" && (
        <Avatar
          image="/images/avatars/avatar.png"
          shape="circle"
          className="shrink-0 w-[30px] h-[30px]"
        />
      )}

      <div className={userType !== "sender" && "message-col space-y-3"}>
        <div className="messageBox group">
          <div

            className={`${
              userType === "sender" && "flex-row-reverse"
            } text-right flex  items-center gap-4 relative`}
          >
            <p
              className={`${
                userType === "sender"
                  ? "bg-primary  text-white"
                  : "bg-bg-secondary text-secondary-text"
              } text-[13px] px-5 py-[14px] rounded-[5px]  text-left`}
            >
              If you're experiencing a fever, it's important to take steps to
              care for yourself. First, make sure to get plenty of rest and stay
              well-hydrated by drinking fluids like water, herbal teas, or clear
              broths.
            </p>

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

export default TextMessage;
