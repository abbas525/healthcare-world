import { Avatar } from "primereact/avatar";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import PostComment from "../forms/PostComment";
import { InputText } from "primereact/inputtext";
import { OverlayPanel } from 'primereact/overlaypanel';
import OptionDropdown from "./OptionDropdown";
import GeneralDropdown from "./GeneralDropdown";
        

const SingleCommentCopy = ( ) => {
  const [reply, setReply] = useState(false);
  const [showAllReplies, setShowAllReplies] = useState(false);
  const [active, setActive] = useState(false);
  const dropdown = useRef(null)
  
  const options = (
    <div className="rounded-b-[5px]  w-[165px] p-[14px] space-y-4">
      <button type="button" onClick={() => setEditComment(true)}  className="flex items-center gap-2 w-full">
        <img src="/images/icons/edit-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Edit Comment</p>
      </button>
      <button
        type="button" 
        className="flex items-center gap-2  w-full"
      >
        <img src="/images/icons/delete-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Delete Comment</p>
      </button>
    </div>
  );

  const [editComment, setEditComment] = useState(false);
  const [editReply, setEditReply] = useState(false);

  const [message, setMessage] = useState(
    " Steve Rogers is simply dummy text of the printing and someone ..."
  );
  const [tempMessage, setTempMessage] = useState(message);

  const replies = [
    "This is such a great post, thanks for sharing!",
    // "I completely agree with what you said!",
    // "This really made me think, well done!",
    // "Loved reading this, looking forward to more!",
  ];

  return (
    <div className="single-request max-w-[95%]">
      <div className="flex gap-[15px] items-start">
        <div className="flex-shrink-0">
          <Avatar
            image="/images/avatars/avatar.png"
            shape="circle"
            className="!w-10 !h-10"
          />
        </div>
        <div className="flex-auto">
          {editComment ? (
            <>
              <InputText
                value={tempMessage}
                onChange={(e) => setTempMessage(e.target.value)}
                className="!text-[14px] leading-tight border-none w-full focus:outline-none focus:shadow-none cursor-text"
                style={{ cursor: "text" }}
                autoFocus
              />
              <div className="flex gap-4 pl-3 mb-2">
                <button
                  onClick={() => {
                    setMessage(tempMessage);
                    setEditComment(false);
                  }}
                  className="text-xs bg-primary text-white font-medium px-2 py-1 rounded-[5px]"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditComment(false)}
                  className="text-xs border !border-border-grey text-secondary-text font-medium px-2 py-1 rounded-[5px]"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <div ref={dropdown} className=" mb-2   flex items-center justify-between relative">
                <p className="text-[14px] leading-tight p-2.5 bg-[#8C98A41A] rounded-[5px] w-fit">{message}</p>
               <button type="button" onClick={() => setActive((prev) => !prev)}>
               <i className="pi pi-ellipsis-h" ></i>
               </button>
               <GeneralDropdown dropdown={dropdown} active={active} options={options} setActive={setActive} width="!w-[165px]"/>
              </div>
              {/* <div className="attachment">
                <img
                  src="/images/avatars/profile-img.png"
                  className="h-[210px] w-auto border border-border-input rounded-[5px]"
                />
              </div> */}
              <div className="text-[13px] text-color-grey tracking-tight flex items-center mb-2 ">
                <span>16</span>m ago
                <span className="bg-color-grey size-[3px] inline-block rounded-full mx-1.5"></span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="text-primary"
                    onClick={() => setReply(true)}
                  >
                    Reply
                  </button>
                </div>

                
              </div>
            </>
          )}

          <div className="reply">
            {replies
              .slice(0, showAllReplies ? replies.length : 1)
              .map((reply) => (
                <div className=" flex gap-[15px] items-start mt-1">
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
                        <div className="p-1.5 bg-[#8C98A41A] rounded-[5px] mb-1">
                          <p className="text-[12px] leading-tight ">{reply}</p>
                        </div>
                        {/* <div className="attachment">
                          <img
                            src="/images/avatars/profile-img.png"
                            className="h-[210px] w-auto border border-border-input rounded-[5px]"
                          />
                        </div> */}
                        <div className="text-[13px] text-color-grey tracking-tight flex items-center">
                          <span>16</span>m ago
                          <span className="bg-color-grey size-[3px] inline-block rounded-full mx-1.5"></span>
                          <div className="mx-1.5 flex gap-2">
                            <button type="button" className="text-primary">
                              Reply
                            </button>
                            <button
                              onClick={() => setEditReply(true)}
                              type="button"
                              className="text-primary"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            {replies.length > 1 && !showAllReplies && (
              <button
                onClick={() => setShowAllReplies(!showAllReplies)}
                type="button"
                className="text-xs text-secondary-text font-medium"
              >
                View {replies.length} more replies...
              </button>
            )}
          </div>

          {reply && (
            <div className="flex gap-[15px] items-center mt-1">
              <div className="flex-shrink-0">
                <Avatar
                  image="/images/avatars/avatar.png"
                  shape="circle"
                  className="!w-5 !h-5"
                />
              </div>
              <PostComment
                isReply={true} 
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleCommentCopy;
