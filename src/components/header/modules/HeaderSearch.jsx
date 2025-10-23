import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import OptionDropdown from "../../shared/OptionDropdown";
import { useEffect, useRef, useState } from "react";
import SearchDropdown from "../../forms/SearchDropdown";

const HeaderSearch = () => {
  const [active, setActive] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const op = useRef(null);
  const dropdown = useRef(null);

  //Logic for Dropdown Close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdown.current && !dropdown.current.contains(e.target)) {
        setActive(false);
        setExpanded(false)
        console.log(active);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const headerSearch = (
    <IconField iconPosition="right" className="relative">
      <InputText
        v-model="value1"
        placeholder="Search"
        className="form-input !pr-10"
        onClick={() => setActive(true)}
      />
      <img
        src="/images/icons/search-grey.svg"
        alt="search"
        className=" absolute inset-y-3 ins right-0 flex items-center pr-4"
      />
    </IconField>
  );
  return (
    <div  ref={dropdown}>
      <div
        className={`absolute left-3 top-[-22px] lg:hidden ${
          expanded && "w-[calc(100vw-75px)] z-[999] top-[-30px] left-[3px]"
        }`}
      >
        <div className="flex items-center relative ">
          <InputText
            onClick={() => setActive(true)}
           
            placeholder="Search..."
            className={`ease-in-out focus:shadow-none  overflow-hidden py-1 !rounded-[5px] mr-auto w-0 border-transparent ${
              expanded
                ? "w-full !border-border-input hover:border-border-input h-[50px] pl-10"
                : "hover:border-transparent"
            }`}
            style={{ transition: "width 0.5s" }}
          />

          <button
            onClick={() => setExpanded(!expanded)}
            className={`absolute size-6 ${expanded && "left-2"}`}
          >
            <img src="/images/icons/search.svg" alt="search icon" />
          </button>
        </div>
      </div>

      <div className=" hidden lg:block">
        {headerSearch}
      </div>
      <SearchDropdown active={active} />
    </div>
  );
};

export default HeaderSearch;
