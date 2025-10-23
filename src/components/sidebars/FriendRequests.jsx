import { Link } from "react-router-dom";
import SingleRequest from "../shared/SingleRequest";
import NoRequest from "../emptyStates/NoRequest";

const FriendRequests = () => {
    return ( 
        <div id="friend-requests" className="bg-white rounded-[5px] border border-[#E7EAF3B3] mb-5">
            <div className="header p-5 border-b border-[#EEF0F6] rounded-t-[5px]">
                <h3 className="text-base text-secondary-text font-semibold">Friend Request <span>(50)</span></h3>
            </div>
            {/* <div className="requests p-5 space-y-5">
               <SingleRequest name="Josh Boyd"/>
               <SingleRequest name="Josh Boyd"/>
               <SingleRequest name="Josh Boyd"/>
            </div> */}
            <NoRequest />
            <div className="footer p-5 border-t border-[#EEF0F6] rounded-b-[5px]">
                <Link to="#" className="text-base text-secondary-text font-medium flex items-center justify-center">
                See All
                <i className="pi pi-angle-right"></i>
                </Link>
            </div>
        </div>
     );
}
 
export default FriendRequests;