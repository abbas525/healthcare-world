import { Button } from "primereact/button";
import { FileUpload } from "primereact/fileupload";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Password } from "primereact/password";
import { useState } from "react";
import { Link } from "react-router-dom";

const EditProfileForm2 = () => {
  const [value, setValue] = useState("");
  const [disable, setDisable] = useState(true);
  return (
    <form>
      <div className="form-group mb-5">
        <label
          htmlFor="Email"
          className="form-label !flex justify-between items-center"
        >
          Email
        </label>
        <InputText
          type="email"
          id="email"
          name="name"
          className="form-input w-full"
        />
      </div>
      <div className="form-group mb-5">
        <label
          htmlFor="Phone"
          className="form-label !flex justify-between items-center"
        >
          Phone Number
        </label>
        <InputText
          type="text"
          id="phone"
          name="phone"
          className="form-input w-full"
          placeholder="Phone Number"
        />
      </div>

      <div className="form-group mb-5" >
        <label htmlFor="Message" className="form-label">
          Message
        </label>
        <InputTextarea
              className="form-input w-full p-[23px] !h-auto text-[14px] resize-none text-secondary-text focus:shadow-none !focus:outline-none"
              rows={5}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
      </div>

      <div className="form-group">
        <label htmlFor="Message" className="form-label">
          Upload
        </label>
        <div className="form-input w-full !h-[133px] relative" >
            <div className="flex flex-col items-center justify-center h-full">
                <img src="/images/icons/img-placeholder.svg" alt="" />
                <p className="text-sm text-color-grey">Upload Image</p>
            </div>
            <FileUpload className="h-full w-full absolute left-0 top-0 m-0 opacity-0 cursor-pointer" mode="basic" name="demo[]" url="/api/upload" accept="image/*" maxFileSize={1000000} 
            pt={{
                basicbutton:{className:"w-full h-full !block "}
            }} 
        />
        </div>
        
      </div>


      <div className="forgot-pass flex justify-end">
        <Button
          label="Save Changes"
          icon="pi pi-check"
          iconPos="left"
          className={`px-5 py-2.5 rounded-[5px]  font-semibold text-base mt-[50px] ${
            disable
              ? "bg-[#F3F5F9]  text-color-grey"
              : "bg-primary text-white"
          }`}
          pt={{
            icon:{className:"!hidden"}
          }}
        />
      </div>
    </form>
  );
};

export default EditProfileForm2;
