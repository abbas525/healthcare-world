import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import UserProfile from "../components/profile/UserProfile";
import SidebarProfile from "../components/sidebars/SidebarProfile";
import { Avatar } from "primereact/avatar";
import { Divider } from "primereact/divider";
import { Button } from "primereact/button";
import { useState } from "react";
import SearchResultRow from "../components/shared/SearchResultRow";
import SearchWithLocation from "../components/sidebars/SearchWithLocation";
const Results = () => {

  return (
    <div className="bg-page-grey">
      <Header />

      <div id="messages" className="mt-5 pb-5  pt-[77px]">
        <div className="container">
          <div className="row flex-col-reverse md:flex-row gap-y-5">
            <div className="col md:w-[26%]">
              <aside className="sticky top-5">
                <div className="bg-white rounded-[5px] border border-[#E7EAF3B3]">
                  <div className="p-5 border-b border-[#EEF0F6]  top-area rounded-t-[5px]">
                    <UserProfile />
                  </div>
                  <div className="py-5 font-medium text-center bg-[#FAFEFF]">
                    <Link to="#">
                      View Profile
                      <span className="ml-2">
                        <i className="pi pi-chevron-right text-sm"></i>
                      </span>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>

            <div className="col md:w-[48%] md:!px-2.5">
              <main className="bg-white rounded-[5px] border border-[#E7EAF3B3] p-5 pb-10">
                <span className="text-color-grey text-[13px]">
                  About 1,300 results
                </span>
                <ul className="suggestion mt-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((index) => (
                    <>
                      <SearchResultRow />
                      <Divider
                        className="!my-4 last:hidden"
                        pt={{ content: { className: "bg-border-grey" } }}
                      />
                    </>
                  ))}
                </ul>
              </main>
            </div>

            <div className="col md:w-[26%]">
            <aside className="sticky top-5">
               <div className="componentOutline">
               <SearchWithLocation />
              </div>
              <div className="componentOutline mt-5">
               <SearchWithLocation />
              </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
