import { Avatar } from "primereact/avatar";
import { useState } from "react";

const ReceiverMessage = ({message}) => {
  const [pinned, setPinned] = useState(false)
  return (
    <div className="flex items-start gap-[13px] sm:max-w-[70%] mr-auto">
      <Avatar
        image="/images/avatars/avatar.png"
        shape="circle"
        className="shrink-0 w-[30px] h-[30px]"
      />

      
      <div className="message-col space-y-3">
      <div className="messageBox group">
      <div className=" text-right flex  items-center gap-4 relative">
        <p className="px-5 py-[14px] text-left rounded-[5px] bg-bg-secondary text-[13px] text-secondary-text">
        {message}
        </p>
        <div className="invisible group-hover:visible shrink-0 flex gap-[10px]">
          <button type="button" className="rounded-full bg-border-grey size-6 flex items-center justify-center ">
           <img src="/images/icons/delete-dark.svg" alt="" />
          </button>
          <button type="button"  className="rounded-full bg-border-grey size-6 flex items-center justify-center" onClick={() => setPinned((prev)=> !prev)}>
           <img src={pinned ?'/images/icons/pin-filled.svg':'/images/icons/pin-dark.svg'}  />
          </button>
        </div>
      </div>

      <div className="flex mt-1">
            <span className="text-xs text-color-grey py-[1px]">08:21</span>
           {pinned && 
           <span className="ml-1"><img src="/images/icons/pin-message.svg" /></span>
           } 
          </div>
      </div>
      </div>
    </div>
  );
};

export default ReceiverMessage;
