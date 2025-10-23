import { useState } from "react";

const TabTriggersVertical = ({ showTemplate, activeIndex, setActiveIndex, setVisibleRight }) => {
  
  return (
    <>  
       
      <ul className="  list-none m-0 p-0 bg-transparent  md:block">
      <li className={`px-2 md:px-5 py-2 md:py-4 ${activeIndex === 0 ? "bg-bg-secondary" : ""}`}>
        <a
          onClick={() => {setActiveIndex(0); setVisibleRight(true)}}
          className={`flex justify-start pl-3 items-end  md:flex-row  md:justify-start text-center md:text-start  gap-3 cursor-pointer text-base font-normal text-color-grey`}
          outlined={activeIndex !== 0}
        >
          <img
            src="/images/icons/profile-icon.svg"
            alt="profile icon"
            className="w-6 h-6 shrink-0"
          />
          <p className="text-secondary-text leading-none">Profile</p>
        </a>
      </li>
      <li className={`px-2 md:px-5 py-2 md:py-4 ${activeIndex === 1 ? "bg-bg-secondary" : ""}`}>
        <a
          onClick={() => {setActiveIndex(1); setVisibleRight(true)}}
          className={`flex justify-start pl-3 items-end  md:flex-row  md:justify-start text-center md:text-start  gap-3 cursor-pointer text-base font-normal text-color-grey`}
          outlined={activeIndex !== 1}
        >
          <img
            src="/images/icons/settings.svg"
            alt="Settings icon"
            className="w-6 h-6 shrink-0"
          />
          <p className="text-secondary-text leading-none">Change Password</p>
        </a>
      </li>
      <li className={`px-2 md:px-5 py-2 md:py-4 ${activeIndex === 2 ? "bg-bg-secondary" : ""}`}>
        <a
          onClick={() => {setActiveIndex(2); setVisibleRight(true)}}
          className={`flex justify-start pl-3 items-end  md:flex-row  md:justify-start text-center md:text-start  gap-3 cursor-pointer text-base font-normal text-color-grey`}
          outlined={activeIndex !== 2}
        >
          <img
            src="/images/icons/coins-icon.svg"
            alt="Share icon"
            className="w-6 h-6 shrink-0"
          />
          <p className="text-secondary-text leading-none">Referrals</p>
        </a>
      </li>
      <li className={`px-2 md:px-5 py-2 md:py-4 ${activeIndex === 3 ? "bg-bg-secondary" : ""}`}>
        <a
          onClick={() => {setActiveIndex(3); setVisibleRight(true)}}
          className={`flex justify-start pl-3 items-end  md:flex-row  md:justify-start text-center md:text-start  gap-3 cursor-pointer text-base font-normal text-color-grey`}
          outlined={activeIndex !== 3}
        >
          <img
            src="/images/icons/share.svg"
            alt="Share icon"
            className="w-6 h-6 shrink-0"
          />
          <p className="text-secondary-text leading-none">Help & Support</p>
        </a>
      </li>

      <li className={`px-2 md:px-5 py-2 md:py-4`}>
        <a
          onClick={() => showTemplate()}
          className={`flex justify-start pl-3 items-end  md:flex-row  md:justify-start text-center md:text-start  gap-3 cursor-pointer text-base font-normal text-color-grey`}
        >
          <img
            src="/images/icons/logout.svg"
            alt="Logout icon"
            className="w-6 h-6 shrink-0"
          />
          <p className="text-secondary-text leading-none">Logout</p>
        </a>
      </li>
    </ul>

    </>
  );
};

export default TabTriggersVertical;
