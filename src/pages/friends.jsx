import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import FriendCard from "../components/shared/FriendCard";

import React, { useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import { Button } from "primereact/button";

const FriendsPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const suggestion = (
    <div className="actions mt-5">
      <button
        type="button"
        className="action primary w-full !font-normal !text-sm !h-[42px] !py-2.5"
      >
        Request
      </button>
    </div>
  );

  const unfriend = (
    <div className="actions mt-5 flex gap-2">
      <button
        type="button"
        className="action secondary border !border-secondary-text w-full !font-normal !text-sm !h-[42px] !py-2.5"
      >
        Unfriend
      </button>
      <Link
        to="#"
        className="action secondary border !border-secondary-text  !font-normal !p-[9px] shrink-0 !text-sm !h-[42px] !w-[42px] "
      >
        <img src="/images/icons/messages.svg" className="w-[24px]" />
      </Link>
    </div>
  );

  const request = (
    <div className="actions mt-5 flex gap-2 items-center">
      <button
        type="button"
        className="action primary w-full !font-normal !text-sm !h-[42px] !py-2.5"
      >
        Confirm
      </button>
      <button
        type="button"
        className="action border border-secondary-text w-full !font-normal !text-sm !h-[42px] !py-2.5"
      >
        Remove
      </button>
    </div>
  );

  return (
   

    <div className="bg-page-grey">
      <Header />
      <div id="friends" className="mt-5 pb-5  pt-[77px]">
        <div className="container">
          <div className="row">
            <div className="col">
             <div className="head componentOutline py-[23px] px-5 mb-5">
             <div className="flex gap-[15px] ">
                <Button
                  onClick={() => setActiveIndex(0)}
                  className={`!text-sm action h-[30px] min-w-[110px] ${activeIndex == 0 ? '!bg-primary active-class !border-primary focus:shadow-none' : 'border-transparent'} `}
                  rounded
                  outlined={activeIndex !== 0}
                  label="Your Friends"
                  pt={{
                    label: {
                        className: activeIndex === 0 ? 'font-medium ' : 'font-normal text-secondary-text ',
                    },
                  }}
                />
                <Button
                  onClick={() => setActiveIndex(1)}
                  className={`!text-sm action h-[30px] min-w-[110px] ${activeIndex == 1 ? '!bg-primary active-class !border-primary focus:shadow-none' : 'border-transparent'} `}
                  rounded
                  outlined={activeIndex !== 1}
                  label="Requests"
                  pt={{
                    label: {
                      className: activeIndex === 1 ? 'font-medium ' : 'font-normal text-secondary-text ',
                    },
                  }}
                />
              </div>
             </div>
            </div>
          </div>

          <div className="tab-content">
            <TabView
              activeIndex={activeIndex}
              onTabChange={(e) => setActiveIndex(e.index)}
              pt={{
                navContainer:{className:"hidden"}
              }}
            >
              <TabPanel>
                <div className="row">
                  <div className="col sm:w-6/12 md:w-4/12 lg:w-3/12">
                    <FriendCard cardType={suggestion} />
                  </div>
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={unfriend} />
                  </div>
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={suggestion} />
                  </div>
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={unfriend} />
                  </div>
                </div>
              </TabPanel>
              <TabPanel>
              <div className="row gap-y-[30px]">
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={request} />
                  </div>
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={request} />
                  </div>
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={request} />
                  </div>
                  <div className="col sm:w-6/12 md:w-4/12  lg:w-3/12">
                    <FriendCard cardType={request} />
                  </div>
                 
                </div>
              </TabPanel>
            </TabView>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsPage;
