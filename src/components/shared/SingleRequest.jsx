import { Button } from "primereact/button";

const SingleRequest = ({name}) => {
  return (
    <div className="single-request flex gap-3 items-start">
      <div className="flex-shrink-0">
        <img
          src="/images/avatars/avatar.png"
          className="w-11 h-11"
          alt="profile image"
        />
      </div>
      <div>
        <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
          {name}
        </h3>
        <p className="text-[13px] text-color-grey">4 mutual friends</p>

        <div className="actions flex gap-2.5 mt-2.5">
          <Button
            label="Confirm"
            className=" bg-primary dark:bg-primary border-primary text-sm text-white !py-1"
            pt={{
              label: { className: "!font-normal" },
            }}
          />

          <Button
            label=" Remove"
            className=" bg-white dark:bg-white  !border-[#E7EAF3B3] text-sm !text-secondary-text !py-1 hover:bg-page-grey"
            pt={{
              label: { className: "!font-normal" },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SingleRequest;
