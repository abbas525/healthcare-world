import { useState } from "react";
import NewFeed from "../components/feeds/NewFeed";
import SinglePost from "../components/feeds/SinglePost";
import Header from "../components/header/Header";
import CommentModal from "../components/modals/CommentModal";
import FriendRequests from "../components/sidebars/FriendRequests";
import MessagesSidebar from "../components/sidebars/MessagesSidebar";
import SidebarProfile from "../components/sidebars/SidebarProfile";
import FeedPost from "../components/feeds/FeedPost";
import { Link } from "react-router-dom";
import SignupOTP from "../components/forms/auth/SignupOTP";
import PostModal from "../components/modals/PostModal";
import PrivacyOptions from "../components/feeds/PrivacyOptions";
import { GeneralModal } from "../components/modals/GeneralModal";
import { Button } from "primereact/button";
import SuggestedPeople from "../components/shared/SuggestedPeople";
import NoPostFound from "../components/emptyStates/NoPostFound";

const Home = () => {
    const messages = [
        { name: "Ben Affleck", text: "Do you have any other questions?" },
        { name: "Team Dentist", text: "Coming right away for the checkup.." },
        { name: "Manuel Clayton", text: "Do you need any further assistance?" },
        { name: "Ben Affleck", text: "I'll explain everything in detail..." },
        { name: "Donald Wilfred", text: "Let me know if you need anything else..." },
        { name: "Ben Affleck", text: "I'll follow up with you tomorrow." },
      ];


    const header= (
        <h3 className="text-base text-secondary-text font-semibold">Post settings</h3>
    )

    const footer = (
        <div>
        <Button
          label="Post"
          autoFocus
          className="action primary !min-w-[auto] !px-[15px] !py-[6px] "
          pt={{
            label: { className: "!text-sm !font-normal" },
          }}
        />
      </div>
    )


    const messageHeader= (
        <h3 className="text-base text-secondary-text font-semibold">Messages</h3>
    )

    const messageFooter = (
        <Link to="#" className="text-base text-secondary-text font-medium flex items-center justify-center">
        See All
        <i className="pi pi-angle-right"></i>
        </Link>
    )


    return ( 
        <div className="bg-page-grey">
            <Header />

            <div id="homepage" className="mt-5 pt-[77px]">
                <div className="container">
                    <div className="row">
                        <div className="col hidden lg:block lg:w-[26%]">
                            <aside id="left">
                            <SidebarProfile />
                            </aside>
                        </div>
                        <div className="col md:w-8/12 lg:w-[48%] md:!px-2.5">
                            <main className="space-y-2.5">
                                
                                 {/* Privacy Modal */}
                               

                                {/* <NewFeed />
                                <FeedPost />
                                <SuggestedPeople /> */}

                                <NoPostFound />
                                
                            </main>
                            
                        </div>
                        <div className="col hidden md:block md:w-4/12 lg:w-[26%]">
                            <aside id="right">
                                
                              <FriendRequests />
                              <MessagesSidebar header={messageHeader} footer={messageFooter}  messages={messages}/>
                            </aside>
                        </div>
                    </div>
                </div>
            </div>
        
        
        </div>
     );
}
 
export default Home;