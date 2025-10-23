import { Avatar } from "primereact/avatar";
import { InputText } from "primereact/inputtext";
import { useState } from "react";

const NestedReply = ({nestedReply}) => {
    const [editReply, setEditReply] = useState(false);
    const [like, setLike] = useState(false);

  const [message, setMessage] = useState(
    " Steve Rogers is simply dummy text of the printing and someone ..."
  );
  const [tempMessage, setTempMessage] = useState(message);
    return ( 
        <div className=" relative after:!left-[8px] pl-[35px] pr-4 replyThread">
        <div className=" flex gap-[15px] items-start mt-2">
          <div className="flex-shrink-0">
            <Avatar
              image="/images/avatars/avatar.png"
              shape="circle"
              className="!w-5 !h-5"
            />
          </div>

          <div className="flex-auto">
            {editReply ? (
              <>
                <InputText
                  value={tempMessage}
                  onChange={(e) => setTempMessage(e.target.value)}
                  className="!text-[12px] leading-tight border-none w-full focus:outline-none focus:shadow-none cursor-text"
                  style={{ cursor: "text" }}
                  autoFocus
                />
                <div className="flex gap-4 pl-3 mb-2">
                  <button
                    onClick={() => {
                      setMessage(tempMessage);
                      setEditReply(false);
                    }}
                    className="text-xs bg-primary text-white font-medium px-2 py-1 rounded-[5px]"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setEditReply(false)}
                    className="text-xs border !border-border-grey text-secondary-text font-medium px-2 py-1 rounded-[5px]"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="p-1.5 bg-[#8C98A41A] rounded-[5px] mb-1 w-fit">
                  <p className="text-[12px] leading-tight ">{nestedReply.text}</p>
                </div>
                <div className="text-[13px] text-color-grey tracking-tight flex items-center">
                  <span>4</span>m ago
                  <span className="bg-color-grey size-[3px] inline-block rounded-full mx-1.5"></span>
                  <div className="flex gap-2 items-center">
                
                  <div className="inline-flex items-center gap-1">
                   <button onClick={()=>{setLike(!like)}}>
                      <img src={like ? '/images/icons/love.svg' : '/images/icons/unliked.svg'} className="size-[14px]" />
                    </button>
                    <span>1</span>
                  </div>
               
                <span className="border-l border-border-input h-3 "></span>
                <button
                  type="button"
                  className="text-primary"
                >
                  Reply
                </button>
              </div>
                </div>
              </>
            )}
          </div>
        </div>
        </div>
     );
}
 
export default NestedReply;