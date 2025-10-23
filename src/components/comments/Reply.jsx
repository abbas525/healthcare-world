import { Avatar } from "primereact/avatar";
import { InputText } from "primereact/inputtext";
import NestedReply from "./NestedReply";
import { useRef, useState } from "react";
import PostComment from "../forms/PostComment";
import GeneralDropdown from "../shared/GeneralDropdown";

const Reply = ({ replies, showAllReplies }) => {
  const [editReply, setEditReply] = useState(false);
  const [replied, setReply] = useState(false);
  const [like, setLike] = useState(false);
  const [viewAll, setViewAll] = useState(false);
  const dropdown = useRef(null);
  const [active, setActive] = useState(false);

  const options = (
    <div className="rounded-b-[5px]  w-[165px] p-[14px] space-y-4">
      <button
        type="button"
        onClick={() => setEditReply(true)}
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

  const [message, setMessage] = useState(
    " Steve Rogers is simply dummy text of the printing and someone ..."
  );
  const [tempMessage, setTempMessage] = useState(message);
  return (
    <>
      {replies.slice(0, showAllReplies ? replies.length : 1).map((reply) => (
        <div className="message reply relative pl-[60px] pr-4 replyThread mainThread before:!left-[68px] before:!top-[25px] before:!bottom-[56px]">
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
                <div className="">
                  <div
                    ref={dropdown}
                    className="mb-2 flex items-center justify-between relative "
                  >
                    <p className="text-[12px] leading-tight p-1.5 bg-[#8C98A41A] rounded-[5px] mb-1 w-fit">
                      {reply.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActive((prev) => !prev)}
                    >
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
                  <div className="text-[13px] text-color-grey tracking-tight flex items-center">
                    <span>4</span>m ago
                    <span className="bg-color-grey size-[3px] inline-block rounded-full mx-1.5"></span>
                    <div className="flex gap-2 items-center">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => {
                            setLike(!like);
                          }}
                        >
                          <img
                            src={
                              like
                                ? "/images/icons/love.svg"
                                : "/images/icons/unliked.svg"
                            }
                            className="size-[14px]"
                          />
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
            </div>
          </div>

          {/* Nested replies */}
          {reply.nestedReplies && reply.nestedReplies.length > 0 && (
            <div className="nested-replies">
              {reply.nestedReplies
                .slice(0, viewAll ? reply.nestedReplies.length : 1)
                .map((nestedReply) => (
                  <NestedReply nestedReply={nestedReply} />
                ))}
            </div>
          )}
          {reply.nestedReplies.length > 1 && !viewAll && (
            <button
              onClick={() => {
                setViewAll(true);
                setReply(true);
              }}
              type="button"
              className="relative text-xs text-secondary-text font-medium pl-[72px] replyThread after:!top-[-32px] after:!h-10 after:!left-[44px]"
            >
              View {reply.nestedReplies.length} more nested replies...
            </button>
          )}
          {replied && (
            <div className="message reply relative pl-[35px] pr-4 after:!top-[-16px] after:!h-10 replyThread after:!left-[8px]">
              <div className="flex gap-[15px] items-center my-2   ">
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
      ))}
    </>
  );
};

export default Reply;
