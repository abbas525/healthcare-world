import { ScrollPanel } from "primereact/scrollpanel";
import ForumMessage from "../message/ForumMessage";

const PinnedMessages = () => {
    return ( 
        <main className="bg-white rounded-[5px]  ">
        <ScrollPanel className="w-[70vw] md:w-[580px]" style={{   height: "calc(100vh - 190px)" }}
        pt={{
            barY:{className:"w-[6px] bg-gray-400"}
        }}
        >
          <div className=" pb-5 space-y-5 !pt-6">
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
     );
}
 
export default PinnedMessages;