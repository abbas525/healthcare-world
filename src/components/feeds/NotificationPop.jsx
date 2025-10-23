import { Link } from "react-router-dom";
import SingleNotification from "../shared/SingleNotification";

const NotificationPop = () => {
    return ( 
        <div id="notificationPop" className="bg-white rounded-[5px] border border-[#E7EAF3B3] mb-5 max-w-[400px] shadow">
            <div className="header p-5 border-b border-[#EEF0F6] rounded-t-[5px]">
                <h3 className="text-base text-secondary-text font-semibold">Notifications</h3>
            </div>
            <div className="requests px-[18px] py-[15px] space-y-5">
               <SingleNotification />
               <SingleNotification />
               <SingleNotification />
               <SingleNotification />
            </div>
            <div className="footer p-5 border-t border-[#EEF0F6] rounded-b-[5px]">
                <Link to="#" className="text-base text-secondary-text font-medium flex items-center justify-center">
                See All
                <i className="pi pi-angle-right"></i>
                </Link>
            </div>
        </div>
     );
}
 
export default NotificationPop;