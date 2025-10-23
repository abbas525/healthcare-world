import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from 'primereact/badge';
const MessageAuthor = ({ trigger, online, setOnline, name }) => {

  
  return (
    <div className="author flex gap-3 items-center">
      <div className="flex-shrink-0">
        <Link to="#" className="relative">
        <img
          src="/images/avatars/avatar.png"
          className="w-[44px] h-[44px]"
          alt="profile image"
        /> 
        {online && <Badge className="bg-[#00D692] min-w-[8px] h-[8px] leading-[8px] absolute right-0 bottom-0.5 border border-white"></Badge>}
        </Link>
      </div>
      <div>
        <Link to="#">
        <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
       {name}
        </h3>
        </Link>
        <p className="text-[13px] text-secondary-text leading-[20px] tracking-tight flex items-center">
        {online ? 'Online' : 'Available on Mobile'}
        </p>
      </div>
      <div className="ml-auto">
       <button type="button" onClick={(e)=>trigger.current.toggle(e)}>
           <i className="pi pi-ellipsis-v text-color-grey"></i>
       </button>
      </div>
    </div>
  );
};

export default MessageAuthor;
