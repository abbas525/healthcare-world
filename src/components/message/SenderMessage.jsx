import { useState } from "react";

const SenderMessage = ({}) => {
  const [pinned, setPinned] = useState(false);

  return (
    <div className="message-col space-y-3 sm:max-w-[70%] ml-auto ">
      <div className="messageBox group">
        <div className=" text-right flex flex-row-reverse items-center gap-4 relative">
          <p className="px-5 py-[14px] rounded-[5px] bg-primary text-[13px] text-white text-left">
          If you're experiencing a fever, it's important to take steps to care
          for yourself. First, make sure to get plenty of rest and stay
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

        <div className="flex mt-1 justify-end ">
          {pinned && (
            <span className="mr-1">
              <img src="/images/icons/pin-message.svg" />
            </span>
          )}
          <span className="text-xs text-color-grey py-[1px]">08:21</span>
        </div>
      </div>
    </div>
  );
};

export default SenderMessage;
