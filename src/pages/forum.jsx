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
import GeneralPostModal from "../components/modals/GeneralPostModal";
import CreatePostForm from "../components/forms/CreatePostForm";
import CreatePoll from "../components/forms/CreatePoll";
import PollView from "../components/shared/PollView";
import ForumModal from "../components/modals/ForumModal";

const ForumPage = () => {
    const [visible, setVisible] = useState(false);
   



    return ( 
        <div className="bg-page-grey">
            <Header />

            <div id="homepage" className="mt-5  pt-[77px]">
                <div className="container">
                    <div className="row justify-center">
                        
                        <div className="col md:w-8/12 lg:w-[48%] md:!px-2.5">
                            <main className="space-y-2.5">
                               <NewFeed  />
                              
                               <FeedPost  />
                            </main>
                            
                        </div>
                         
                    </div>
                </div>
            </div>
        
            <ForumModal visible={visible} setVisible={setVisible}/>
        </div>
     );
}
 
export default ForumPage;