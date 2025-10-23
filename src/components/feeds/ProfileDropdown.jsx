import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";

const ProfileDropdown = () => {
  return (
    <div id="profilePop" className=" w-[180px]">
      <div className="header p-3 border-b border-[#EEF0F6] rounded-t-[5px] flex flex-col gap-3">

        <div className="flex gap-2">
            <Avatar image="/images/avatars/avatar.png" shape="circle" className="shrink-0"/>
            <div>
            <h3 className="text-sm font-medium text-secondary-text leading-tight">
                Daniel Boyd
            </h3>
            <p className="text-xs text-color-grey">Radiologist</p>
            </div>
        </div>
        
       
        <Link
        to="/profile"
          label=""
          className=" bg-white dark:bg-white border !border-[#E7EAF3B3] !font-normal text-[13px] !text-secondary-text !py-1 hover:bg-page-grey action secondary"
        >View Profile</Link>
      </div>

      <div className="rounded-b-[5px] p-3 space-y-4">
        <Link to="#" className="flex items-center gap-2">
          <img src="/images/icons/settings.svg" alt="settings icon" />
          <p className="text-[13px] leading-none">Account Settings</p>
        </Link>
        <Link to="#" className="flex items-center gap-2">
          <img src="/images/icons/share.svg" alt="share icon" />
          <p className="text-[13px] leading-none">Share Application</p>
        </Link>
        <Link to="#" className="flex items-center gap-2">
          <img src="/images/icons/logout.svg" alt="logout icon" />
          <p className="text-[13px] leading-none text-[#D60101]">Logout</p>
        </Link>
      </div>
    </div>
  );
};

export default ProfileDropdown;
