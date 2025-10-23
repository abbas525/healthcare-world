import { useEffect, useRef } from "react";

const GeneralDropdown = ({active, options, width, setActive, dropdown}) => {
 
    
     //Logic for Dropdown Close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if ( dropdown.current && !dropdown.current.contains(e.target)) {
        setActive(false);  
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);
    return ( 
        <div
        ref={dropdown}
      className={`${width}   search-results top-8 right-0 sm:mt-2 absolute z-[999] sm:w-[400px] bg-white border border-page-grey rounded-[5px] transition-opacity duration-200 ease-in-out shadow-md ${
        active ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
        {options}

    </div>
     );
}
 
export default GeneralDropdown;