import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";

import { Checkbox } from 'primereact/checkbox';
import { useState } from "react";

const ExperienceProfile = ({ handleModal }) => {
  const [checked, setChecked] = useState(false);



  let addExperience = (
    <>
      <div className="form-group mb-5">
        <label htmlFor="Name" className="form-label">
          Title
        </label>
        <InputText
          type="text"
          id="title"
          name="title"
          className="form-input w-full"
          placeholder="Ex: Sales Manager"
        />
      </div>
      <div className="form-group mb-5">
        <label htmlFor="Name" className="form-label">
          Company Name
        </label>
        <InputText
          type="text"
          id="company"
          name="company"
          className="form-input w-full"
          placeholder="Ex: Microsoft"
        />
      </div>
      <div className="form-group mb-5 row">
        <div className="col md:w-6/12 md:pr-2">
          <label htmlFor="Country" className="form-label">
            Start Date
          </label>
          <Dropdown
            id="startMonth"
            name="startMonth"
            optionLabel="name"
            placeholder="Select a Month"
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
        <div className="col md:w-6/12 md:pl-2">
          <label htmlFor="Country" className="form-label">
            Year
          </label>
          <Dropdown
            id="startYear"
            name="startYear"
            optionLabel="name"
            placeholder="Select a Year"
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

      <div className="form-group mb-5 row">
        <div className="col md:w-6/12 md:pr-2">
          <label htmlFor="Country" className="form-label">
            End Date
          </label>
          <Dropdown
            id="endMonth"
            name="endMonth"
            options={''}
            optionLabel="name"
            placeholder="Select a Month"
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
        <div className="col md:w-6/12 md:pl-2">
          <label htmlFor="Country" className="form-label">
            Year
          </label>
          <Dropdown
            id="endYear"
            name="endYear"
            options={''}
            optionLabel="name"
            placeholder="Select a Year"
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
      
      <div className="form-group flex items-start gap-2.5">
      <Checkbox
      onChange={e => setChecked(e.checked)}
      checked={checked}
      className="custom-checkbox"
      pt={{
        box:{className:"!rounded-[3px] !size-5"}
      }}
    />
    <p className="text-[14px] text-color-grey">I am currently working in this role</p>
        </div>
    </>
  );
  let editExperience = (
    <>
      <div className="form-group mb-5">
        <label htmlFor="Name" className="form-label">
          Title
        </label>
        <InputText
          type="text"
          id="title"
          name="title"
          className="form-input w-full"
          placeholder="Ex: Sales Manager"
        />
      </div>
      <div className="form-group mb-5">
        <label htmlFor="Name" className="form-label">
          Company Name
        </label>
        <InputText
          type="text"
          id="company"
          name="company"
          className="form-input w-full"
          placeholder="Ex: Microsoft"
        />
      </div>
      <div className="form-group mb-5 row">
        <div className="col md:w-6/12 md:pr-2">
          <label htmlFor="Country" className="form-label">
            Start Date
          </label>
          <Dropdown
            id="startMonth"
            name="startMonth"
            options={''}
            optionLabel="name"
            placeholder="Select a Month"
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
        <div className="col md:w-6/12 md:pl-2">
          <label htmlFor="Country" className="form-label">
            Year
          </label>
          <Dropdown
            id="startYear"
            name="startYear"
            options={''}
            optionLabel="name"
            placeholder="Select a Year"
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

      <div className="form-group mb-5 row">
        <div className="col md:w-6/12 md:pr-2">
          <label htmlFor="Country" className="form-label">
            End Date
          </label>
          <Dropdown
            id="endMonth"
            name="endMonth"
            options={''}
            optionLabel="name"
            placeholder="Select a Month"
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
        <div className="col md:w-6/12 md:pl-2">
          <label htmlFor="Country" className="form-label">
            Year
          </label>
          <Dropdown
            id="endYear"
            name="endYear"
            options={''}
            optionLabel="name"
            placeholder="Select a Year"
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
      
      <div className="form-group flex items-start gap-2.5">
      <Checkbox
      onChange={e => setChecked(e.checked)}
      checked={checked}
      className="custom-checkbox"
      pt={{
        box:{className:"!rounded-[3px] !size-5"}
      }}
    />
    <p className="text-[14px] text-color-grey">I am currently working in this role</p>
        </div>
    </>
  );

  return (
    <>
      <div className="p-5 border-b border-border-grey flex items-center justify-between">
        <h3 className="text-base font-semibold ">Experience</h3>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => handleModal("Add Experience", addExperience)}
          >
            <img src="/images/icons/plus-icon.svg" alt="Add Icon" />
          </button>
          <button
            type="button"
            onClick={() => handleModal("Edit Experience", editExperience)}
          >
            <img src="/images/icons/edit-icon-dark.svg" alt="Edit Icon" />
          </button>
        </div>
      </div>
      <div>
        <div className="flex gap-2.5 items-center p-5 border-b border-border-grey last:border-none">
          <img
            src="/images/icons/details-placeholder.png"
            className="size-[47px]"
          />
          <ul>
            <li className="text-[13px] font-medium text-secondary-text leading-[17px]">
              Head of Security Architure
            </li>
            <li className="text-[13px] text-secondary-text leading-[17px]">
              Mayo Clinics
            </li>
            <li className="text-[13px] text-color-grey leading-[17px]">
              Feb 2024 - Present
            </li>
          </ul>
        </div>
        <div className="flex gap-2.5 items-center p-5 border-b border-border-grey last:border-none">
          <img
            src="/images/icons/details-placeholder.png"
            className="size-[47px]"
          />
          <ul>
            <li className="text-[13px] font-medium text-secondary-text leading-[17px]">
              Honorary Research Fellow
            </li>
            <li className="text-[13px] text-secondary-text leading-[17px]">
              Cleveland Clinic
            </li>
            <li className="text-[13px] text-color-grey leading-[17px]">
              Feb 2024 - Present
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default ExperienceProfile;
