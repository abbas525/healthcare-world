import "primeicons/primeicons.css";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { FileUpload } from "primereact/fileupload";
import { useState } from "react";

const FirstSignup = () => {
const [date, setDate] = useState(null);
  const [toggleField, setToggleField] = useState(true);


  const [selectedCity, setSelectedCity] = useState(null);
  const cities = [
    { name: "New York", code: "NY" },
    { name: "Rome", code: "RM" },
    { name: "London", code: "LDN" },
    { name: "Istanbul", code: "IST" },
    { name: "Paris", code: "PRS" },
  ];

  const handleChange =() => {
    console.log('uploaded');
    
  }
    return ( 

        <div id="step1" className="">
                  <div className="profile mb-10 h-[140px] w-[140px] mx-auto relative">
                    <img
                      src="/images/logos/profile-placeholder.svg"
                      alt="profile-placeholder"
                      className="w-full h-full rounded-full object-cover"
                    />
                    {/* <label className="upload-icon" htmlFor="fileInput">
                      <img
                        src="/images/logos/add-plus.svg"
                        className="absolute right-0 top-0 cursor-pointer"
                        alt="Upload Icon"
                        width="40"
                        height="40"
                      />
                    </label> */}

                    <FileUpload
                    auto
                      className="absolute right-0 top-0 cursor-pointer "
                      id="fileInput"
                      mode="basic"
                      name="fileInput"
                      accept="image/*"
                      maxFileSize={1000000}
                      chooseLabel=" "
                      pt={{
                        input: { id: "fileInput" },
                        basicButton: {className: " !inline-block !p-0 !w-[39px] !h-[39px] !rounded-full top-[-10px]"},
                        chooseIcon:{className:"w-full h-[15px] !m-0 align-bottom"},
                        label:{className: "hidden"},
                        
                      }}
                    />
                  </div>

                  <h3 className="mb-5">Personal Details</h3>

                  {toggleField ? (
                    <div className="form-group mb-6">
                      <label
                        htmlFor="Phone"
                        className="form-label !flex justify-between items-center"
                      >
                        Phone Number
                        <button
                        type="button"
                          onClick={() => setToggleField(!toggleField)}
                          className="!mb-0 form-label text-secondary-text !font-normal underline"
                        >
                          Signup with email
                        </button>
                      </label>
                      <InputText
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input w-full"
                        placeholder="Phone Number"
                      />
                    </div>
                  ) : (
                    <div className="form-group mb-6">
                      <label
                        htmlFor="Email"
                        className="form-label !flex justify-between items-center"
                      >
                        Email
                        <button
                        type="button"
                          onClick={() => setToggleField(!toggleField)}
                          className="!mb-0 form-label text-secondary-text !font-normal underline"
                        >
                          Signup with phone
                        </button>
                      </label>
                      <InputText
                        type="email"
                        id="Email"
                        name="email"
                        className="form-input w-full"
                        placeholder="Enter Email"
                      />
                    </div>
                  )}

                  <div className="form-group mb-6">
                    <label htmlFor="Name" className="form-label">
                      Name
                    </label>
                    <InputText
                      type="text"
                      id="name"
                      name="name"
                      className="form-input w-full"
                      placeholder="Enter Name"
                    />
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
                        panel:{className:"!absolute !w-auto !mt-2 !top-[50%]"},
                    }}
                    showIcon
                    />
                    
                  </div>

                  <div className="form-group mb-6">
                    <label htmlFor="Country" className="form-label">
                      Country
                    </label>
                    <Dropdown
                      id="country"
                      name="Country"
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.value)}
                      options={cities}
                      optionLabel="name"
                      placeholder="Select a Country"
                      className="form-input !w-full"
                      pt={{
                        input: { className: "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600" },
                        trigger: { className: "!justify-end" },
                      }}
                    />
                  </div>

                  <div className="form-group mb-6">
                    <label htmlFor="City" className="form-label">
                      City
                    </label>
                    <Dropdown
                      id="city"
                      name="City"
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.value)}
                      options={cities}
                      optionLabel="name"
                      placeholder="Select a City"
                      className="form-input !w-full"
                      pt={{
                        input: { className: "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600" },
                        trigger: { className: "!justify-end" },
                      }}
                    />
                  </div>
                  <div className="form-group mb-6">
                    <label htmlFor="State" className="form-label">
                      State
                    </label>
                    <Dropdown
                      id="state"
                      name="state"
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.value)}
                      options={cities}
                      optionLabel="name"
                      placeholder="Select a State"
                      className="form-input !w-full"
                      pt={{
                        input: { className: "!p-0 placeholder:text-[#8C98A4] text-sm !text-gray-600" },
                        trigger: { className: "!justify-end" },
                      }}
                    />
                  </div>

                  <div className="form-group mb-6">
                    <label htmlFor="Password" className="form-label">
                      Choose Password
                    </label>
                    <Password
                      id="Password"
                      name="password"
                      className="!block w-full"
                      placeholder="Choose Password"
                      pt={{
                        input: { className: "w-full form-input" },
                      }}
                      toggleMask
                    />
                  </div>

                  <div className="form-group mb-6">
                    <label htmlFor="Confirm-Password" className="form-label">
                      Confirm Password
                    </label>
                    <Password
                      id="confirmPassword"
                      name="confirmPassword"
                      className="!block w-fulll"
                      placeholder="Confirm Password"
                      pt={{
                        input: { className: "w-full form-input" },
                      }}
                      toggleMask
                    />
                  </div>
                </div>
               
     );
}
 
export default FirstSignup;