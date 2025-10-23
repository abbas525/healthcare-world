import UserDetails from "../shared/UserDetails";
import UserProfile from "../profile/UserProfile";
import { Link } from "react-router-dom";

const SidebarProfile = () => {
  return (
    <div className="bg-white rounded-[5px] border border-[#E7EAF3B3]">
      <div className=" border-b border-[#EEF0F6]  top-area rounded-t-[5px] h-[220px] flex flex-col relative">
        <div className="absolute top-[38px] w-full "><UserProfile /></div>
        <div className="shrink-0 h-[80px] px-5 bg-[#FAFEFF] border-b border-[#EEF0F6] rounded-t-[5px]"></div>
        <div className=" h-full px-5 bg-white"></div>
      </div>
      <div className="text-base font-medium text-secondary-text p-[18px] text-center    !bg-[#FCFCFC] rounded-b-[5px]">
        <Link to="#">
            View Profile
       </Link>
        </div>
    </div>
  );
};

export default SidebarProfile;
