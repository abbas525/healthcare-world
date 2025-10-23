import { Link } from "react-router-dom";
import SingleMessage from "../message/SingleMessage";
import { useState } from "react";
import { ScrollPanel } from "primereact/scrollpanel";
import { InputText } from "primereact/inputtext";
import { NewConversation } from "../modals/NewConversation";

const MessagesSidebar = ({
  messages,
  header,
  footer,
  activeIndex,
  setActiveIndex,
  setVisible,
  online,
  setOnline,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [newChat, setNewChat] = useState(false);

  const heading = (
    <div className="flex items-center justify-between">
      <h3 class="text-base text-secondary-text font-semibold mr-2">Messages</h3>

      <div className="flex items-center relative ml-auto">
        <InputText
          placeholder="Search..."
          className={`ease-in-out focus:shadow-none  overflow-hidden py-1 !rounded-[5px] ml-auto w-0 border-transparent ${
            expanded
              ? "w-full !border-border-input hover:border-border-input "
              : "hover:border-transparent"
          }`}
          style={{ transition: "width 0.5s" }}
        />

        <button
          onClick={() => setExpanded(!expanded)}
          className="absolute right-1"
        >
          <img src="/images/icons/search.svg" alt="search icon" />
        </button>
      </div>
      <button className="ml-2" onClick={() => setNewChat(prev => !prev)}>
         <i className="pi pi-plus"></i>
        </button>
    </div>
  );

  return (
    <div
      id="messages"
      className="bg-white rounded-[5px] border border-[#E7EAF3B3] "
    >
      <div className="header p-5 border-b border-[#EEF0F6] rounded-t-[5px]">
        {header || heading}
      </div>
      <div className="requests">
        <ul className=" list-none m-0 p-0 bg-transparent">
          <ScrollPanel
            style={{ width: "100%", height: "calc(100vh - 206px)" }}
            className="h-[calc(100vh-95px) sm:h-[470px]]"
            pt={{
              barY: { className: "bg-[#DFDFDF]" },
            }}
          >
            {messages.length > 0 ? (
              <>
                {messages.map((message, index) => (
                  <li
                    className={`single-request py-4 px-5 ${
                      activeIndex === index ? "bg-bg-secondary" : "bg-white"
                    }`}
                  >
                    <SingleMessage
                      name={message.name}
                      message={message.text}
                      index={index}
                      setActiveIndex={setActiveIndex}
                      setVisible={setVisible}
                      online={online}
                      setOnline={setOnline}
                    />
                  </li>
                ))}
              </>
            ) : (
              <div className="px-5 py-5 h-full flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <img
                    src="/images/pages/empty-inbox.png"
                    alt="Empty Chat"
                    className="size-[200px]"
                  />
                  <h3 className="text-base font-medium">No Messages</h3>
                  <p className="text-[13px] text-center text-color-grey">
                    No messages in your inbox
                  </p>
                </div>
              </div>
            )}
          </ScrollPanel>
        </ul>
      </div>
      <div className="footer p-5 border-t border-[#EEF0F6] rounded-b-[5px]">
        {footer}
      </div>

      <NewConversation visible={newChat} setVisible={setNewChat} online={online}/>
    </div>
  );
};

export default MessagesSidebar;
