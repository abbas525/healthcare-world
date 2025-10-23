import { Button } from "primereact/button";
import { FileUpload } from "primereact/fileupload";
import { useRef, useState } from "react";
const EditProfileImage = ({ isSignup }) => {
 
  const onUpload = () => {
    alert("Image Uploaded");
  };

  const fileInputRef = useRef(null);
  return (
    
      <div className="flex gap-5 items-center">
        <div className="profile h-[100px] w-[100px] relative shrink-0">
          <img
            src="/images/logos/profile-placeholder.svg"
            alt="profile-placeholder"
            className="w-full h-full rounded-full object-cover"
          />
         {!isSignup && 
          <label className="upload-icon" htmlFor="fileInput">
            <img
              onClick={() => fileInputRef.current.getInput().click()}
              src="/images/logos/add-plus.svg"
              className="absolute right-0 top-0 cursor-pointer"
              alt="Upload Icon"
              width="28"
              height="28"
            />
          </label>
          }
        </div>
        <div>
          <h4 className="text-base leading-none text-secondary-text font-semibold mb-[14px]">
            Profile Image
          </h4>
          <p className="text-sm text-color-grey leading-none mb-4">
            JPG, GIF or PNG. Max size of 800K
          </p>
          <div className="actions flex gap-2.5 items-center">
            <FileUpload
              ref={fileInputRef}
              chooseLabel="Upload"
              className="uploadBtn cursor-pointer"
              mode="basic"
              name="demo[]"
              url="/api/upload"
              accept="image/*"
              maxFileSize={1000000}
              onUpload={onUpload}
              pt={{
                chooseIcon: { className: "hidden" },
                basicButton: {
                  className:
                    "bg-primary dark:bg-primary border-primary text-sm text-white   !px-4 py-[6px]",
                },
              }}
            />

            <Button
              label="Delete"
              className=" bg-white dark:bg-white  !border-[#E7EAF3B3] text-sm !text-secondary-text !py-1 hover:bg-page-grey px-5"
              pt={{
                label: { className: "!font-normal" },
              }}
            />
          </div>
        </div>
      </div> 
  );
};

export default EditProfileImage;
