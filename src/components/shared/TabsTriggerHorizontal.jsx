import { useState } from "react";

const TabsTriggerHorizontal = ({activeIndex, setActiveIndex}) => {


    return ( 
        <div className="container">
            <div className="row">
              <div className="col">
                <ul className="flex flex-1 list-none m-0 p-0 bg-transparent border-t border-border-grey">
                  <li
                    className={`py-6 px-3 relative ${
                      activeIndex === 0
                        ? " after:block after:h-[2px] after:w-full after:absolute after:bg-primary after:bottom-0 after:left-0"
                        : ""
                    }`}
                  >
                    <a
                      onClick={() => setActiveIndex(0)}
                      className={` cursor-pointer text-[13px] font-normal text-color-grey ${
                        activeIndex === 0 ? "!font-medium text-primary" : ""
                      }`}
                      outlined={activeIndex !== 0}
                      label="Posts"
                    >
                      Posts
                    </a>
                  </li>
                  <li
                    className={`py-6 px-3 relative ${
                      activeIndex === 1
                        ? " after:block after:h-[2px] after:w-full after:absolute after:bg-primary after:bottom-0 after:left-0"
                        : ""
                    }`}
                  >
                    <a
                      onClick={() => setActiveIndex(1)}
                      className={`cursor-pointer text-[13px] font-normal text-color-grey ${
                        activeIndex === 1 ? "!font-medium text-primary" : ""
                      }`}
                      outlined={activeIndex !== 1}
                      label="Posts"
                    >
                      Webinar
                    </a>
                  </li>
                  <li
                    className={`py-6 px-3 relative ${
                      activeIndex === 2
                        ? " after:block after:h-[2px] after:w-full after:absolute after:bg-primary after:bottom-0 after:left-0"
                        : ""
                    }`}
                  >
                    <a
                      onClick={() => setActiveIndex(2)}
                      className={`cursor-pointer text-[13px] font-normal text-color-grey ${
                        activeIndex === 2 ? "!font-medium text-primary" : ""
                      }`}
                      outlined={activeIndex !== 2}
                      label="Posts"
                    >
                      Forums
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
     );
}
 
export default TabsTriggerHorizontal;