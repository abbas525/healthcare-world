import { Image } from "primereact/image";
import HeaderSearch from "./modules/HeaderSearch";
import NavMenu from "./modules/NavMenu";
import { Avatar } from "primereact/avatar";
import React, { useRef } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import ProfileDropdown from "../feeds/ProfileDropdown";
import OptionDropdown from "../shared/OptionDropdown";
import { Link } from "react-router-dom";
import Navbar from "./modules/Navbar";

const Header = () => {
  const op = useRef(null);
  
  return (
    <header className="border-b border-[#E7EAF3B3] bg-white  fixed left-0 w-full  top-0 z-[999]">
      <div className="container">
        <div className="row xxs:py-2.5 md:py-0 items-end md:items-center justify-between ">
          <div className="col xxs:w-3/12 md:w-3/12 lg:w-5/12">
            <div className="row flex-row items-center">
              <div className="col xxs:w-6/12 lg:w-5/12">
                <Link to="/">
                <Image src="/images/logos/site-logo.svg" className="hidden lg:block " alt="Image" />
                <Image src="/images/logos/logo.svg" className="lg:hidden w-10 h-10" alt="Image" />
                </Link>
              </div>

              <div className="col xxs:w-6/12 lg:w-7/12">
                <HeaderSearch />
              </div>
            </div>
          </div>

          <div className="col xxs:w-9/12 md:w-9/12 lg:w-6/12 !pl-0 ">
            <div className="right flex items-center justify-end">
              {/* <NavMenu /> */}
              <Navbar />
              <div>
              <button  className="flex items-center gap-2" type="button" onClick={(e) => op.current.toggle(e)}>
                <Avatar
                  className="ml-2 !w-10 !h-10 shrink-0"
                  image="/images/avatars/avatar.png"
                  shape="circle"
                />
               
                  <img src="/images/icons/arrow-down.svg" />
                </button>
                  <OptionDropdown ref={op} children={<ProfileDropdown />} top={true}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
