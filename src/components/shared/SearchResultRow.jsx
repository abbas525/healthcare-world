import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";
import { useState } from "react";
import { Link } from "react-router-dom";

const SearchResultRow = () => {
    const [request, setRequest] = useState(false)
    return ( 
        <li
        className=" last:pb-4 first:rounded-t-[5px] flex items-start justify-between"
      
      >
        <Link className="flex items-center gap-[10px]">
          <Avatar
            image="/images/avatars/avatar.png"
            shape="circle"
            className="mr-2 !size-11 shrink-0"
          />
          <div style={{ flex: "1" }}>
            <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
              Veronica Bless
            </h3>

            <p className="text-[13px] text-color-grey leading-[20px] tracking-tight flex items-center">
              Urologist
            </p>
            <p className="text-xs text-secondary-text leading-[20px] tracking-tight flex items-center">
              Greater Seattle Area
            </p>
          </div>
        </Link>
        <div className="actions flex gap-2">
        <Button
        onClick={()=>setRequest((prev)=> !prev)}
            label={!request ? 'Request':'Requested'}
            className={`text-sm focus:!shadow-none !py-1  px-[10px] ${!request ? '!border-primary !text-primary hover:bg-primary hover:!text-white bg-white ':'!border-none !bg-border-input !text-secondary-text'}`}
            pt={{
              label: { className: "!font-normal" },
            }}
          />
          <Link
            to="#"
            className="action secondary border !border-border-input   !font-normal !p-[5px] shrink-0 !text-sm size-[30px] "
          >
            <img
              src="/images/icons/messages.svg"
              className="!w-[18px]"
            />
          </Link>
        </div>
      </li>
     );
}
 
export default SearchResultRow;