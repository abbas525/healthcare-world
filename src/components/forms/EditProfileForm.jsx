import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { Dialog } from "primereact/dialog";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { FileUpload } from "primereact/fileupload";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { SelectButton } from "primereact/selectbutton";
import { useState } from "react";
import { Link } from "react-router-dom";
import { GeneralModal } from "../modals/GeneralModal";
import SignupOTP from "./auth/SignupOTP"
import { OTPModal } from "../modals/OTPModal";

const EditProfileForm = () => {
  const [date, setDate] = useState(null);
  const [visible, setVisible] = useState(false);
  const [interest, setInterest] = useState(null);
  const [modal, setModal] = useState(false)
  const items = [
    { name: "Cardiology", value: 1 },
    { name: "Neurology", value: 2 },
    { name: "Oncology", value: 3 },
  ];
  return (
    <>
      
      <div className="row">
        <div className="col mb-5"><h3>Personal Details</h3></div>
        <div className="col md:w-6/12 md:pr-[10px]">
          <div className="form-group mb-6">
            <label
              htmlFor="Name"
              className="form-label !flex justify-between items-center"
            >
              Name
            </label>
            <InputText
              type="text"
              id="name"
              name="name"
              className="form-input w-full"
            />
          </div>
          <div className="form-group mb-6 relative">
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
              className="form-input w-full !pr-[58px]"
              placeholder="Phone Number"
            />
            <button type="button" onClick={() => setModal(true)} className="absolute px-3 py-2 right-2 leading-none top-[48%] rounded-[20px] bg-[#F3F5F9] text-sm text-primary font-medium">Add</button>
          </div>

          <div className="form-group mb-6 md:mb-0">
            <label htmlFor="Country" className="form-label">
              Country
            </label>
            <Dropdown
              id="country"
              name="Country"
              optionLabel="name"
              placeholder="Select a Country"
              className="form-input !w-full"
              pt={{
                input: {
                  className:
                    "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600",
                },
                trigger: { className: "!justify-end" },
              }}
            />
          </div>
        </div>

        <div className="col md:w-6/12 md:pl-[10px]">
          <div className="form-group mb-6 relative">
            <label
              htmlFor="Email"
              className="form-label !flex justify-between items-center"
            >
              Email
            </label>
            <InputText
              type="email"
              id="Email"
              name="email"
              className="form-input w-full !pr-[80px]"
              placeholder="Enter Email"
            />
            <button type="button" className="absolute px-3 py-2 right-2 leading-none top-[48%] rounded-[20px] bg-[#F3F5F9] text-sm text-primary font-medium">Change</button>
          </div>
          <div className="form-group mb-6">
            <label htmlFor="birth_date" className="form-label">
              Date of Birth
            </label>
            <Calendar
              value={date}
              onChange={(e) => setDate(e.value)}
              className="z-10 w-full p-calendar"
              inputClassName="form-input !rounded-r-none !border-r-0"
              dateFormat="MM dd yy"
              pt={{
                panel: { className: "!absolute !w-auto !mt-2 !top-[50%]" },
              }}
              showIcon
            />
          </div>

          <div className="form-group mb-6 md:mb-0 flex justify-between">
            <div className="w-[48%]">
              <label htmlFor="City" className="form-label">
                City
              </label>
              <Dropdown
                id="city"
                name="City"
                optionLabel="name"
                placeholder="Select a City"
                className="form-input !w-full"
                pt={{
                  input: {
                    className:
                      "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600",
                  },
                  trigger: { className: "!justify-end" },
                }}
              />
            </div>
            <div className="w-[48%]">
              <label htmlFor="State" className="form-label">
                State
              </label>
              <Dropdown
                id="state"
                name="state"
                optionLabel="name"
                placeholder="Select a State"
                className="form-input !w-full"
                pt={{
                  input: {
                    className:
                      "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600",
                  },
                  trigger: { className: "!justify-end" },
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <Divider
        className="!my-[30px] "
        pt={{ content: { className: "bg-border-grey" } }}
      />

      <div className="row">
      <div className="col mb-5"><h3>Additional Details</h3></div>
        <div className="col md:w-6/12 md:pr-[10px]">
          <div>
            <span className="form-label">Medical Document</span>
            <div className="profile mb-6 md:mb-0 px-[12px] py-[20px]  w-full border border-border-input rounded-[5px]">
              <div className=" flex ">
                <div className="labels">
                  <label className="upload-icon  text-sm" htmlFor="uploadDoc">
                    <p className="font-medium mb-2">Medical ID</p>
                    <p className="text-color-grey">
                      Please provide your work ID badge or medical
                      license/certificate.
                    </p>
                  </label>
                </div>

                <FileUpload
                  mode="basic"
                  name="uploadDoc"
                  url="/api/upload"
                  accept="image/*"
                  maxFileSize={1000000}
                  chooseLabel="Upload"
                  pt={{
                    input: { id: "uploadDoc" },
                    chooseIcon: { className: "hidden" },
                    basicButton: {
                      className:
                        "bg-transparent !text-primary border-color-grey cursor-pointer",
                    },
                    fileName: { className: "contentt" },
                  }}
                />
              </div>
              <div className="added-file  mt-5 flex items-start justify-between gap-[12px] bg-[#F3F5F9] px-3 py-2.5 rounded-[5px]">
                <div className="flex items-start gap-[12px]">
                  <span>
                    <img
                      src="/images/icons/document-text.svg"
                      alt="document-text"
                    />
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-secondary-text">
                      medical license.pdf
                    </p>
                    <span className="text-xs text-color-grey">200 KB</span>
                  </div>
                </div>
                <div>
                  <button type="button">
                    <img src="/images/icons/trash.svg" alt="trash" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col md:w-6/12 md:pl-[10px]">
          <span className="form-label">Personal ID Document</span>
          <div className="profile mb-6 md:mb-0 px-[12px] py-[20px]  w-full border border-border-input rounded-[5px]">
            <div className=" flex ">
              <div className="labels">
                <label className="upload-icon  text-sm" htmlFor="uploadDoc">
                  <p className="font-medium mb-2">Personal ID</p>
                  <p className="text-color-grey">
                    Please provide your work ID badge or medical
                    license/certificate.
                  </p>
                </label>
              </div>

              <FileUpload
                mode="basic"
                name="uploadDoc"
                url="/api/upload"
                accept="image/*"
                maxFileSize={1000000}
                chooseLabel="Upload"
                pt={{
                  input: { id: "uploadDoc" },
                  chooseIcon: { className: "hidden" },
                  basicButton: {
                    className:
                      "bg-transparent !text-primary border-color-grey cursor-pointer",
                  },
                  fileName: { className: "contentt" },
                }}
              />
            </div>
            <div className="added-file  mt-5 flex items-start justify-between gap-[12px] bg-[#F3F5F9] px-3 py-2.5 rounded-[5px]">
                <div className="flex items-start gap-[12px]">
                  <span>
                    <img
                      src="/images/icons/document-text.svg"
                      alt="document-text"
                    />
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-secondary-text">
                      medical license.pdf
                    </p>
                    <span className="text-xs text-color-grey">200 KB</span>
                  </div>
                </div>
                <div>
                  <button type="button">
                    <img src="/images/icons/trash.svg" alt="trash" />
                  </button>
                </div>
              </div>
          </div>
        </div>
      </div>

      <Divider
        className="!my-[30px] "
        pt={{ content: { className: "bg-border-grey" } }}
      />

        <div className="row">
        <div className="col mb-5"><h3>Additional Details</h3></div> 
        <div className="col md:w-6/12 md:pr-[10px]">
        <div className="form-group mb-6 md:mb-0 relative">
                      <label htmlFor="Speciality" className="form-label">
                        Select Speciality
                      </label>
                      <Dropdown
                        id="speciality"
                        name="Speciality"
                        optionLabel="name"
                        placeholder="Select Speciality"
                        className="form-input !w-full"
                        pt={{
                          input: {
                            className: "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600",
                          },
                          trigger: { className: "!justify-end" },
                        }}
                      />
                    </div>
        </div>
        <div className="col md:w-6/12 md:pl-[10px]">
        <div className="form-group mb-6 md:mb-0 ">
                      <div className="flex items-center justify-between ">
                        <label htmlFor="Interest" className="form-label mb-0">
                          Select Interest
                        </label>
                        <Button type="button" icon="pi pi-plus text-color-grey " onClick={() => setVisible(true)}  className="bg-transparent border-none hover:!bg-transparent !hover:text-inherit !hover:border-none focus:!outline-none focus:!shadow-none !pr-0 !py-0" />
                          <Dialog header="Add Interest" visible={visible} footer={  <Button className="bg-primary dark:bg-primary border-primary text-sm text-white !py-2" label="Add"  onClick={() => setVisible(false)} autoFocus />}  onHide={() => {if (!visible) return; setVisible(false); }}
                            pt={{
                              mask: {className: "!bg-transparent z-10 "},
                              root: {className:"w-[80vw] md:w-[34vw]"},
                              content: {className:"pb-4"}
                            }}
                            >
                          <InputText className="form-input"/>
                         
                        </Dialog>
                      </div>
                      
                      <SelectButton
                        value={interest}
                        onChange={(e) => setInterest(e.value)}
                        optionLabel="name"
                        options={items}
                        multiple
                        className="flex flex-wrap gap-y-3"
                        pt={{
                          button: {
                            className:
                              "!rounded-full mr-2 !px-3 !py-1.5 !border",
                          },
                          label: { className: "font-normal text-sm" },
                        }}
                      />
                    </div>
        </div>
        </div>

        <Divider
        className="!my-[30px] "
        pt={{ content: { className: "bg-border-grey" } }}
      />

        <div className="row">
        <div className="col mb-5"><h3>Current Employment Status</h3></div>
        <div className="col md:w-6/12 md:pr-[10px]">
        <div className="form-group mb-6 relative">
                  <label htmlFor="Speciality" className="form-label">
                    Status
                  </label>
                  <Dropdown
                    id="speciality"
                    name="Speciality"
                    optionLabel="name"
                    placeholder="Employed"
                    className="form-input !w-full"
                    pt={{
                      input: { className: "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600" },
                      trigger: { className: "!justify-end" },
                    }}
                  />
                </div>
                <div className="form-group mb-6">
                  <label htmlFor="EmployerAddress" className="form-label">
                    Employer Address
                  </label>
                  <InputText
                    type="text"
                    id="EmployerAddress"
                    name="EmployerAddress"
                    className="form-input w-full"
                    placeholder="Enter Address"
                  />
                </div>
        </div> 
        <div className="col md:w-6/12 md:pl-[10px]">
        <div className="form-group mb-6">
                  <label htmlFor="EmployerName" className="form-label">
                    Employer Name
                  </label>
                  <InputText
                    type="text"
                    id="EmployerName"
                    name="EmployerName"
                    className="form-input w-full"
                    placeholder="Enter Name"
                  />
                </div>
        </div> 
        </div>


       <OTPModal visible={modal} setVisible={setModal}/>
      
    </>
  );
};

export default EditProfileForm;
