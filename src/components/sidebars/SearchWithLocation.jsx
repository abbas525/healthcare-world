import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { InputText } from "primereact/inputtext";
import { useState } from "react";

const SearchWithLocation = () => {

  const locations = [
    { name: "Greensboro (NC)", discipline: "Radiology", key: "RAD" },
    { name: "Chelyabinsk", discipline: "Cardiology", key: "CAR" },
    { name: "Resistencia", discipline: "Neurology", key: "NEU" },
    { name: "Krasnodar", discipline: "Pediatrics", key: "PED" },
    { name: "Vladikavkaz (Osetinskaya ASSR)", discipline: "Oncology", key: "ONC" },
  ];
  const [selectedLocations, setSelectedLocations] = useState([locations[1]]);
  console.log('selectedLocations:', selectedLocations);
    const onLocationChange = (e) => {
    let _selectedLocations = [...selectedLocations];

    if (e.checked)
        _selectedLocations.push(e.value);
    else
        _selectedLocations = _selectedLocations.filter(location => location.key !== e.value.key);

    setSelectedLocations(_selectedLocations);
};


    return ( 
        <div>
        <form className="flex items-center relative p-4 pb-0">
          <InputText
            placeholder="Search"
            className="focus:shadow-none h-[40px] form-input placeholder:text-[#414141] !pr-8"
          />
        </form>

        <div className=" p-4 border-b border-[#EEF0F6]">
           <div className="space-y-4  ">
           {locations.map((location, index) => {
              return (
                <div key={location.key} className="flex items-end">
                  <div className="ml-2 flex-shrink-0">
                  <Checkbox
                    className="ml-auto !size-4"
                    name="location"
                    inputId={location.key} 
                    value={location} 
                    onChange={onLocationChange} 
                    checked={selectedLocations.some((item) => item.key === location.key)} 
                    pt={{
                      box:{className:"!size-4 !rounded-[3px] "}
                    }}
                  />
                  </div>
                  <div className="ml-3 text-secondary-text text-sm leading-4">
                    {location.name}
                  </div>
                </div>
              );
            })}
           </div>
           
        </div>
        <div className=" font-medium text-center bg-[#FAFEFF] flex gap-[15px] justify-end p-[14px]">
        <Button
            label=" Clear"
            className=" bg-white dark:bg-white !px-2 !border-[#414141] text-sm !text-secondary-text !py-1 hover:bg-page-grey"
            pt={{
              label: { className: "!font-normal" },
            }}
          />
        <Button
            label="Show results"
            className={`text-sm focus:!shadow-none !py-1  px-[10px] '!border-primary   hover:!text-primary bg-primary !text-white hover:bg-white `}
            pt={{
              label: { className: "!font-normal" },
            }}
          />
         </div>
      </div>
     );
}
 
export default SearchWithLocation;