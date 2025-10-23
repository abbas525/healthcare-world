import { Avatar } from "primereact/avatar";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import PostComment from "../forms/PostComment";
import { InputText } from "primereact/inputtext";
import { OverlayPanel } from "primereact/overlaypanel";
import OptionDropdown from "./OptionDropdown";
import GeneralDropdown from "./GeneralDropdown";
import NestedReply from "../comments/NestedReply";
import Reply from "../comments/Reply";

const SingleComment = ({replies}) => {
  const [reply, setReply] = useState(false);
  const [showAllReplies, setShowAllReplies] = useState(false);
  const [active, setActive] = useState(false);
  const dropdown = useRef(null);
  const [like, setLike] = useState(false);

  console.log("reply", reply);

  const options = (
    <div className="rounded-b-[5px]  w-[165px] p-[14px] space-y-4">
      <button
        type="button"
        onClick={() => setEditComment(true)}
        className="flex items-center gap-2 w-full"
      >
        <img src="/images/icons/edit-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Edit Comment</p>
      </button>
      <button type="button" className="flex items-center gap-2  w-full">
        <img src="/images/icons/delete-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Delete Comment</p>
      </button>
    </div>
  );

  const [editComment, setEditComment] = useState(false);
  

  const [message, setMessage] = useState(
    " Steve Rogers is simply dummy text of the printing and someone ..."
  );
  const [tempMessage, setTempMessage] = useState(message);

  

  return (
    <div className="single-request max-w-[95%]">
      {/* 1st Comment */}
      <div
        className="message relative mainThread"
        id="message-1"
      >
        <Avatar
          image="/images/avatars/avatar.png"
          shape="circle"
          className="!w-10 !h-10 absolute top-0 left-[10px] "
        />
        {editComment ? (
          <>
            <InputText
              value={tempMessage}
              onChange={(e) => setTempMessage(e.target.value)}
              className="!text-[14px] leading-tight border-none w-full focus:outline-none focus:shadow-none cursor-text"
              style={{ cursor: "text" }}
              autoFocus
            />
            <div className="flex gap-4 mb-2 pl-[60px] pr-4">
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
          <div className="message-content pl-[60px]">
            <div
              ref={dropdown}
              className=" mb-2 flex items-center justify-between relative z-10"
            >
              <p className="text-[14px] leading-tight p-2.5 bg-[#8C98A41A] rounded-[5px] w-fit">
                {message}
              </p>
              <button type="button" onClick={() => setActive((prev) => !prev)}>
                <i className="pi pi-ellipsis-h"></i>
              </button>
              <GeneralDropdown
                dropdown={dropdown}
                active={active}
                options={options}
                setActive={setActive}
                width="!w-[165px]"
              />
            </div>
            <div className="text-[13px] text-color-grey tracking-tight flex items-center mb-2 ">
              <span>16</span>m ago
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
                  onClick={() => {
                    setReply(true);
                  }}
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Replies */}
        <div class="replies" id="reply-1-1">
              <Reply replies={replies} showAllReplies={showAllReplies}  />
              {replies.length > 1 && !showAllReplies && (
               <button
              onClick={() => {setShowAllReplies(true); setReply(true)}}
              type="button"
              className="relative text-xs text-secondary-text font-medium pl-[60px] replyThread after:!top-[-35px] after:!h-11"
            >
              View {replies.length} more replies...
            </button>
          )}
          {reply && (
            <div className="message reply relative pl-[60px] pr-4 after:!top-[-16px] after:!h-10 replyThread">
              <div className="flex gap-[15px] items-center mt-1   ">
                <div className="flex-shrink-0">
                  <Avatar
                    image="/images/avatars/avatar.png"
                    shape="circle"
                    className="!w-5 !h-5"
                  />
                </div>
                <PostComment isReply={true} />
              </div>
            </div>
          )}

         
        </div>
      </div>
    </div>
  );
};

export default SingleComment;
