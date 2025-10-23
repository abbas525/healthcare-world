import { ScrollPanel } from "primereact/scrollpanel";
import Header from "../components/header/Header";
import ForumMessage from "../components/message/ForumMessage";

const ForumMessages = () => {
  return (
    <div className="bg-page-grey">
      <Header />

      <div id="messages" className="mt-5 pb-5  pt-[77px]">
        <div className="container">
          <div className="row justify-center">
            <div className="col md:w-6/12 md:!px-2.5">
              <main className="bg-white rounded-[5px] border border-[#E7EAF3B3] ">
                <div className="header px-5 py-8 border-b border-[#EEF0F6] rounded-t-[5px]">
                  <h1 class="text-lg text-secondary-text font-semibold">
                  Pinned Messages
                  </h1>
                </div>
                <ScrollPanel style={{ width: "100%", height: "calc(100vh - 190px)" }}>
                  <div className="px-5 py-5 space-y-5 ">
                     <ForumMessage currentUser={true}/>
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                     <ForumMessage />
                  </div>
                </ScrollPanel>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumMessages;
