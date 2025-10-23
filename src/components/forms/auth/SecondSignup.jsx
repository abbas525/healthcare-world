import "primeicons/primeicons.css";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dialog } from 'primereact/dialog';
import { Dropdown } from "primereact/dropdown";
import { FileUpload } from "primereact/fileupload";
import { SelectButton } from "primereact/selectbutton";
import { useState } from "react";

const SecondSignup = () => {

  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null);
  const cities = [
    { name: "New York", code: "NY" },
    { name: "Rome", code: "RM" },
    { name: "London", code: "LDN" },
    { name: "Istanbul", code: "IST" },
    { name: "Paris", code: "PRS" },
  ];


    //Interests
    const [interest, setInterest] = useState(null);
    const items = [
      { name: "Cardiology", value: 1 },
      { name: "Neurology", value: 2 },
      { name: "Oncology", value: 3 },
      { name: "Pediatrics", value: 4 },
      { name: "Gastroenterology", value: 5 },
      { name: "Urology", value: 6 },
      { name: "Ophthalmology", value: 7 },
      { name: "Psychiatry", value: 8 },
      { name: "Rheumatology", value: 9 },
      { name: "Hematology", value: 10 },
      { name: "Pulmonology", value: 11 },
      { name: "Pathology", value: 12 },
    ];

    const footerContent = (
      <div>
          <Button label="No" icon="pi pi-times" onClick={() => setVisible(false)} className="p-button-text" />
          <Button label="Yes" icon="pi pi-check" onClick={() => setVisible(false)} autoFocus />
      </div>
  );

  
    return ( 
<>
<div id="step2" className="">
                  <h3 className="mb-5">Additional Details</h3>
                  <span className="form-label">Medical Document</span>
                 <div className="profile mb-7 px-[12px] py-[20px]  w-full border border-border-input rounded-[5px]">
                 <div className=" flex ">
                    <div className="labels">
                      <label
                        className="upload-icon  text-sm"
                        htmlFor="uploadDoc"
                      >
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
                        <span><img src="/images/icons/document-text.svg" alt="document-text" /></span>
                        <div>
                            <p className="text-[13px] font-medium text-secondary-text">medical license.pdf</p>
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
                 <span className="form-label">Personal ID Document</span>
                 <div className="profile mb-7 px-[12px] py-[20px]  w-full border border-border-input rounded-[5px]">
                 <div className=" flex ">
                    <div className="labels">
                      <label
                        className="upload-icon  text-sm"
                        htmlFor="uploadDoc"
                      >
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
                  
                 </div>

                  <h3 className="mb-5">Area Of Specialization</h3>
                  <div className="form-group mb-6">
                    <div className="form-group mb-6 relative">
                      <label htmlFor="Speciality" className="form-label">
                        Select Speciality
                      </label>
                      <Dropdown
                        id="speciality"
                        name="Speciality"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.value)}
                        options={cities}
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
                    <div className="form-group mb-6 ">
                      <div className="flex items-center justify-between mb-5 ">
                        <label htmlFor="Interest" className="form-label">
                          Select Interest
                        </label>
                        <Button type="button" icon="pi pi-plus text-color-grey " onClick={() => setVisible(true)}  className="bg-transparent border-none hover:!bg-transparent !hover:text-inherit !hover:border-none focus:!outline-none focus:!shadow-none !pr-0 " />
                          <Dialog header="Add Interest" visible={visible} footer={  <Button className="bg-primary dark:bg-primary border-primary text-sm text-white !py-2" label="Add"  onClick={() => setVisible(false)} autoFocus />}  onHide={() => {if (!visible) return; setVisible(false); }}
                            pt={{
                              mask: {className: "!bg-transparent z-10 "},
                              root: {className:"w-[80vw] md:w-[34vw]"},
                              content: {className:"pb-4"}
                            }}
                            >
                          <InputText value={value} onChange={(e) => setValue(e.target.value)} className="form-input"/>
                         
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

                  <h3 className="mb-5">Current Employment Status</h3>
                <div className="form-group mb-6 relative">
                  <label htmlFor="Speciality" className="form-label">
                    Status
                  </label>
                  <Dropdown
                    id="speciality"
                    name="Speciality"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.value)}
                    options={cities}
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
                
</>
        
     );
}
 
export default SecondSignup;