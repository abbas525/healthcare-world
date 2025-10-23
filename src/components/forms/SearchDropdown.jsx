import { Avatar } from "primereact/avatar";
import { Skeleton } from "primereact/skeleton";
import { Link } from "react-router-dom";
import { ScrollPanel } from 'primereact/scrollpanel';
const SearchDropdown = ({ active }) => {
  return (
    <div
      className={`left-[-10px] lg:left-auto w-[330px] search-results top-8 lg:top-auto sm:mt-2 absolute z-[999] sm:w-[400px] bg-white border border-page-grey rounded-[5px] transition-opacity duration-200 ease-in-out shadow-2xl ${
        active ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="suggestions p-4 border-b border-page-grey">
        <div className="flex justify-between mb-5">
        <p className="text-sm text-color-grey">Recent searches</p>
        <button className="text-sm text-color-grey underline">Clear All</button>
        </div>
        <ScrollPanel style={{ width: '100%', height: '50px' }}
        pt={{
            barX:{style:{bottom:"-45px"},className:"!visible mt-5 !h-[5px] !bg-gray-300"},
            content:{className:" whitespace-nowrap"}
        }}
        >
       {[1,2,3 ].map(() => (
         <button type="button"  className="shrink-0 mr-2 last:mr-0">
         <span className="text-sm text-secondary-text flex items-center py-2 px-2.5 rounded-[5px] leading-none  bg-[#f5f5f5]">
           Craig{" "}
           <img
             src="/images/icons/search-grey.svg"
             className="size-4 shrink-0 ml-2"
           />
         </span>
       </button>
       ))}
        </ScrollPanel>
      </div>

      <p className="text-sm text-color-grey p-4 !pb-3">Friends & People</p>
      <ul className="suggestions border-b border-page-grey">
        {[1, 2, 3, 4].map((index) => (
          <li
            className="px-4 py-3 bg-white hover:bg-page-grey first:rounded-t-[5px]"
            key={index}
          >
            <Link className="flex items-center gap-[10px]">
              <Avatar
                image="/images/avatars/avatar.png"
                shape="circle"
                className="mr-2 !size-11 shrink-0"
              />
              <div style={{ flex: "1" }}>
                <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
                  Veronica Bless
                </h3>

                <p className="text-[13px] text-color-grey leading-[20px] tracking-tight flex items-center">
                  Urologist
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="footer flex justify-center p-4">
        <Link to="/results" className="text-sm">
          See All{" "}
          <span className="ml-2">
            <i className="pi pi-chevron-right text-sm"></i>
          </span>
        </Link>
      </div>
    </div>
  );
};

export default SearchDropdown;
