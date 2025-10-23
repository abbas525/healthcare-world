import { Button } from "primereact/button";
import UserProfile from "../profile/UserProfile";
import { useState } from "react";

const RequestCard = ({ person }) => {
  const [request, setRequest] = useState(false);
  return (
    <div className="w-[145px] border border-border-grey rounded-[6px]">
      <div className="text-center relative">
        <img
          src={person.src}
          className="w-full h-[109px] object-cover object-top rounded-t-[6px]"
        />
        <h3 className="text-sm font-medium text-secondary-text my-2 leading-none">
          {person.name}
        </h3>
        <p className="text-[13px] text-color-grey leading-none">Radiologist</p>
        <button className="size-5 absolute top-[7px] right-[7px] rounded-full bg-secondary-text flex items-center justify-center">
          <i
            className="pi pi-times text-white"
            style={{ fontSize: "11px" }}
          ></i>
        </button>
      </div>
      <div className="p-2.5 pt-3">
        <Button
          label="Request"
          className="w-full bg-primary dark:bg-primary border-primary text-sm text-white !py-1   "
          pt={{
            label: { className: "!font-normal" },
          }}
        />
      </div>
    </div>
  );
};

export default RequestCard;
