import { Button } from "primereact/button";
import { Link } from "react-router-dom";
import { Badge } from 'primereact/badge';

const SingleMessage = ({avatar, name, message, index, setActiveIndex, setVisible, online, setOnline}) => {
  return (
   
 
      <a onClick={() => {setActiveIndex(index); setVisible(true)}} className="flex gap-3 items-center cursor-pointer">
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
        <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
          {name}
        </h3>
        <p className="text-[13px] text-secondary-text leading-[20px] tracking-tight">{message}</p>
      </div>
      <div className="ml-auto">
        <p className="text-xs ">30m</p>
        <div className="flex justify-center mt-2"><Badge value="2" className="!min-w-4 !min-h-4 !h-4 !leading-4 text-[10px] " ></Badge></div>
      </div>
      </a>
  

  );
};

export default SingleMessage;
