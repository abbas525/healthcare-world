import { InputTextarea } from "primereact/inputtextarea";
import Header from "../../components/header/Header";
import PostAuthor from "../../components/shared/PostAuthor";
import MessagesSidebar from "../../components/sidebars/MessagesSidebar";
import SendMessage from "../../components/forms/SendMessage";
import { TabView, TabPanel } from "primereact/tabview";
import { ScrollPanel } from "primereact/scrollpanel";
import ReceiverMessage from "../../components/message/ReceiverMessage";
import SenderMessage from "../../components/message/SenderMessage";
import { useState, useRef, useEffect } from "react";
import OptionDropdown from "../../components/shared/OptionDropdown";
import { InputText } from "primereact/inputtext";
import { Sidebar } from "primereact/sidebar";
import MessageAuthor from "../../components/shared/MessageAuthor";
import MultimediaMessage from "../../components/message/MultimediaMessage";
import TextMessage from "../../components/message/TextMessage";
import { GeneralModal } from "../../components/modals/GeneralModal";
import PinnedMessages from "../../components/shared/PinnedMessages";
import { ProgressBar } from "primereact/progressbar";
const MessagesPage = () => {
  const op = useRef(null);
  const scrollPanel = useRef(null);
  const fileInputRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [modal, setModal] = useState(false);
  const [online, setOnline] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [attachment, setAttachment] = useState([]);

  const [scroll, setScroll] = useState(false);


 

  const handleRemove = (e, i) => {
    e.preventDefault();

    const newFiles = attachment.filter((file, index) => index !== i);
    setAttachment(newFiles);
    if (newFiles.length === 0) {
      fileInputRef.current.clear();

   }
 }


  //Scrolling to New Message
  useEffect(() => {
    const parent = document.getElementById("scrollParent");
    parent.scrollTop = parent.scrollHeight;

    setScroll(false);
  }, [scroll]);

  //Media Query Handling Starts
  const checkScreenSize = () => {
    setIsMobile(window.matchMedia("(max-width: 640px)").matches);
  };

  useEffect(() => {
    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);
  //Media Query Handling Ends

  const messages = [
    { name: "Ben Affleck", text: "Do you have any other questions?" },
    { name: "Team Dentist", text: "Coming right away for the checkup.." },
    { name: "Manuel Clayton", text: "Do you need any further assistance?" },
    { name: "Ben Affleck", text: "I'll explain everything in detail..." },
    {
      name: "Donald Wilfred",
      text: "Let me know if you need anything else...",
    },
    { name: "Ben Affleck", text: "I'll follow up with you tomorrow." },
    { name: "Emily Clark", text: "Can you send me the updated file?" },
    {
      name: "Sophia Turner",
      text: "The meeting has been rescheduled to 3 PM.",
    },
    { name: "John Doe", text: "I'll be out of the office tomorrow." },
    { name: "Jane Smith", text: "Thanks for the quick response!" },
    { name: "Team Support", text: "We have resolved the issue on our end." },
    {
      name: "Alex Johnson",
      text: "I'll send the documents by the end of the day.",
    },
    {
      name: "Rachel Green",
      text: "Let's discuss this further in the meeting.",
    },
    { name: "Peter Parker", text: "I appreciate your prompt feedback." },
    {
      name: "Tony Stark",
      text: "I'll make sure everything is ready before the deadline.",
    },
  ];

  //Options for Conversation Popup
  const options = (
    <div className="rounded-b-[5px]  w-[165px] p-[14px] space-y-4">
      <button type="button" className="flex items-center gap-2  w-full">
        <img src="/images/icons/delete-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Delete Chat</p>
      </button>
      <button
        type="button"
        onClick={() => setModal(true)}
        className="flex items-center gap-2 w-full"
      >
        <img src="/images/icons/pin.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Pinned Messages</p>
      </button>
    </div>
  );

  //Header for Mobile View Chat
  const mobileHeader = (authorInfo) => (
    <div className="flex align-items-center gap-2 w-full">
      <div className="header px-5  w-full">
        <MessageAuthor
          trigger={op}
          online={online}
          setOnline={setOnline}
          name={authorInfo}
        />{" "}
        {/* Pass authorInfo */}
        <OptionDropdown ref={op} children={options} top={false} />
      </div>
    </div>
  );

  return (
    <div className="bg-page-grey">
      <Header />

      <div id="messages" className="mt-5  pt-[77px]">
        <div className="container">
          <div className="row">
            <div className="col  sm:w-5/12 lg:w-4/12">
              <aside>
                <MessagesSidebar
                  activeIndex={activeIndex}
                  setActiveIndex={setActiveIndex}
                  setVisible={setVisible}
                  online={online}
                  setOnline={setOnline}
                  messages={messages}
                />
              </aside>
            </div>
            {isMobile ? (
              <div className="col sm:hidden">
                <Sidebar
                  closeIcon={<i className="pi pi-chevron-left"></i>}
                  visible={visible}
                  header={mobileHeader(messages[activeIndex]?.name)}
                  position="right"
                  onHide={() => setVisible(false)}
                  className="w-full md:w-20rem lg:w-30rem col md:!hidden !shadow-none"
                  pt={{
                    header: {
                      className:
                        "flex-row-reverse border-b border-[#EEF0F6] !px-0",
                    },
                    content: { className: "!p-0" },
                    closeButton: { className: "focus:shadow-none" },
                    mask: { className: "col md:!hidden !p-0" },
                  }}
                >
                  <main className="bg-white ">
                    <TabView
                      activeIndex={activeIndex}
                      onTabChange={(e) => {
                        setActiveIndex(e.index);
                        console.log(e.index);
                      }}
                      pt={{
                        navcontent: { className: "hidden" },
                      }}
                    >
                      {messages.map((message) => {
                        return (
                          <TabPanel key={message.name}>
                            <div>
                            <ScrollPanel
                              className="overflow-hidden"
                              style={{ width: "100%", height: "100vh" }}
                              pt={{
                                content: { className: "h-[calc(100%-50px)]" },
                              }}
                            >
                              <div className="py-5 space-y-4 h-[calc(100%+18px)]">
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                <ReceiverMessage
                                  message={message.text}
                                  isPinned={true}
                                />
                                
                              </div>
                            </ScrollPanel>
                            <ScrollPanel  style={{ width: '100%', height: '80px' }} pt={{barY:{className:"!w-[5px] bg-gray-400"}, content:{className:"grid items-end"}}}>
            {attachment.map((file, index) => (
              <div className="flex gap-4 w-full bg-white p-3 border-t border-border-input last:border-b">
              <img src={file.objectURL} className="size-8" />
              <div className="flex-1">
                <p className="text-secondary-text text-xs font-medium">
                  {file.name} - {" "}
                  <span className="text-color-grey">{Math.floor(file.size/1024)} KB</span>
                </p>
                
                <div>
                <span className="text-xs text-primary font-medium">Uploading...</span>
                <ProgressBar value={50} className="!h-[6px]" pt={{label:{className:"hidden"}}}></ProgressBar>
                </div>
              </div>
              <button onClick={(e) => handleRemove(e, index)}>
                <i className="pi pi-times"></i>
              </button>
            </div>
            ))}
            </ScrollPanel>
                            </div> 
                            <div className="footer bg-white z-[999] py-1 px- border-t border-border-grey fixed bottom-0 w-[calc(100%-30px)]">
                              <SendMessage isMobile={true} />
                            </div>
                          </TabPanel>
                        );
                      })}
                    </TabView>
                  </main>
                </Sidebar>
              </div>
            ) : (
              <div className="col sm:w-7/12  lg:w-8/12 md:!px-2.5 hidden sm:block">
                <main className="bg-white rounded-[5px] border border-[#E7EAF3B3] ">
                  <TabView
                    activeIndex={activeIndex}
                    onTabChange={(e) => {
                      setActiveIndex(e.index);
                      console.log(e.index);
                    }}
                    pt={{
                      navcontent: { className: "hidden" },
                    }}
                  >
                    {messages?.map((message) => (
                      <TabPanel>
                        <div className="header px-5 py-4 border-b border-[#EEF0F6] rounded-t-[5px]">
                          <MessageAuthor
                            online={online}
                            setOnline={setOnline}
                            name={message.name}
                            trigger={op}
                          />
                          <OptionDropdown
                            ref={op}
                            children={options}
                            top={false}
                          />
                        </div>
                      <div>
                        <ScrollPanel
                          style={{
                            width: "100%",
                            height: `calc(100vh - 302px - ${attachment.length > 0 ? 100 : 0}px)`,
                          }}
                          pt={{
                            content: {
                              id: "scrollParent",
                              className: "scroll-smooth relative",
                            },
                            barY: { className: "" },
                          }}
                        >
                          <div className="px-5 py-5 space-y-4 grid items-end ">
                            <ReceiverMessage message={message.text} />
                            <TextMessage userType="sender" />
                            <TextMessage userType="reciever" />
                            <TextMessage userType="sender" />
                            <TextMessage userType="reciever" />
                            <TextMessage userType="sender" />
                            <TextMessage userType="reciever" />
                            <TextMessage userType="sender" />
                            <TextMessage userType="reciever" />
                            {/* <MultimediaMessage
                              mediaType="video"
                              userType="sender"
                            />
                            <MultimediaMessage
                              mediaType="video"
                              userType="receiver"
                            /> */}
                          </div>

                          {/* FOR EMPTY CONVERSATION */}

                          {/* <div className="px-5 py-5 h-full flex items-center justify-center">
                            <div className="flex flex-col items-center">
                              <img
                                src="/images/pages/empty-chat.png"
                                alt="Empty Chat"
                                className="size-[200px]"
                              />
                              <h3 className="text-base font-medium">
                                No Conversation
                              </h3>
                              <p className="text-[13px] text-center text-color-grey">
                                There are no chats in your feed
                              </p>
                            </div>
                          </div> */}
                        </ScrollPanel>
                        {attachment.length > 0 && 
                            <div className="  mx-auto   z-[999] w-[calc(100%-20px)] ">
                            <ScrollPanel
                              style={{ width: "100%", height: "100px" }}
                              pt={{
                                barY: { className: "!w-[5px] bg-gray-400" },
                                content: { className: "grid items-end" },
                              }}
                            >
                              {attachment.map((file, index) => (
                                <div className="flex gap-4 w-full bg-white p-3 border-t border-border-input last:border-b">
                                  <img
                                    src={file.objectURL}
                                    className="size-8"
                                  />
                                  <div className="flex-1">
                                    <p className="text-secondary-text text-xs font-medium">
                                      {file.name} -{" "}
                                      <span className="text-color-grey">
                                        {Math.floor(file.size / 1024)} KB
                                      </span>
                                    </p>
                                    {/* <p className="text-secondary-text text-xs">Attached</p> */}
                                    <div>
                                      <span className="text-xs text-primary font-medium">
                                        Uploading...
                                      </span>
                                      <ProgressBar
                                        value={50}
                                        className="!h-[6px]"
                                        pt={{ label: { className: "hidden" } }}
                                      ></ProgressBar>
                                    </div>
                                  </div>
                                  <button
                                    onClick={(e) => handleRemove(e, index)}
                                  >
                                    <i className="pi pi-times"></i>
                                  </button>
                                </div>
                              ))}
                            </ScrollPanel>
                          </div>
                          }
                        </div>
                        <div className="footer py-10 px-5 bg-[#F8FAFD] border-t border-border-grey ">
                          <SendMessage setAttachment={setAttachment} ref={fileInputRef}/>
                          {/* <button onClick={()=>setScroll(true)}>Send</button> */}
                        </div>
                      </TabPanel>
                    ))}
                  </TabView>
                </main>
              </div>
            )}
          </div>
        </div>
        <GeneralModal
          visible={modal}
          setVisible={setModal}
          children={<PinnedMessages />}
          headerElement={<h3>Pinned Messages</h3>}
        />
      </div>
    </div>
  );
};

export default MessagesPage;
