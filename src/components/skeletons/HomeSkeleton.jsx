import Header from "../header/Header";
import { Skeleton } from "primereact/skeleton";

const HomeSkeleton = () => {
  return (
    <div className="bg-page-grey">
      <Header />

      <div id="homepage" className="mt-5 pt-[77px]">
        <div className="container">
          <div className="row">
            <div className="col hidden lg:block lg:w-[26%]">
              <aside id="left">
                <div className="bg-white rounded-[5px] border border-[#E7EAF3B3]">
                  <div className="p-5 border-b border-[#EEF0F6] bg-[#FAFEFF] top-area rounded-t-[5px]">
                    <div className=" flex flex-col items-center ">
                      <Skeleton shape="circle" size="5rem"></Skeleton>
                      <Skeleton
                        height="0.5rem"
                        width="5rem"
                        className="mb-2"
                      ></Skeleton>
                      <Skeleton
                        height="0.5rem"
                        width="10rem"
                        className="mb-2"
                      ></Skeleton>
                    </div>
                  </div>

                  <div className="p-5 text-center">
                    <Skeleton
                      height="1rem"
                      width="7rem"
                      className="mb-2 mx-auto"
                    ></Skeleton>
                  </div>
                </div>
              </aside>
            </div>
            <div className="col md:w-8/12 lg:w-[48%] md:!px-2.5">
              <main className="space-y-2.5">
              <div id="newFeed" className="componentOutline p-[15px]">
                <div className="flex items-center gap-2 justify-start">
                 <Skeleton
                  shape="circle"
                  size="2rem"
                ></Skeleton>
                <Skeleton height="0.5rem" width="5rem" className="mb-2"></Skeleton>
                </div>
                </div>
                <div className="feed p-5 componentOutline">
                <div className="flex items-center mb-4">
                <Skeleton
                  shape="circle"
                  size="2.5rem"
                  className="mr-2"
                ></Skeleton>
                <div>
                  <Skeleton height="0.5rem" width="10rem" className="mb-2"></Skeleton>
                  <Skeleton height="0.5rem" width="5rem" className="mb-2"></Skeleton>
                </div>
                
              </div>
                   <Skeleton height="0.5rem" width="100%" className="mb-2"></Skeleton>
                  <Skeleton height="0.5rem" width="75%" className="mb-2"></Skeleton>
                  <Skeleton height="200px" width="100%" className="mb-2"></Skeleton>

                  <div className="flex gap-4 mt-4">
                  <Skeleton height="1rem" width="3rem" className="mb-2"></Skeleton>
                  <Skeleton height="1rem" width="3rem" className="mb-2"></Skeleton>
                </div>
                </div>
              </main>
            </div>
            <div className="col hidden md:block md:w-4/12 lg:w-[26%]">
              <aside id="right">
                <div
                  id="friend-requests"
                  className="bg-white rounded-[5px] border border-[#E7EAF3B3] mb-5"
                >
                  <div className="header p-5 border-b border-[#EEF0F6] rounded-t-[5px]">
                     <Skeleton height="1rem" width="7rem"  ></Skeleton>
                  </div>
                  <div className="requests p-5 space-y-5">
                    <ul>
                      {[1, 2, 3].map((item) => (
                        <li className="mb-3">
                          <div className="flex items-center">
                            <Skeleton
                              shape="circle"
                              size="3rem"
                              className="mr-2"
                            ></Skeleton>
                            <div style={{ flex: "1" }}>
                              <Skeleton height="0.5rem" width="25%" className="mb-2"></Skeleton>
                              <Skeleton height="0.5rem" width="25%"></Skeleton>
                              <div className="flex gap-[10px]">
                              <Skeleton height="1.5rem" width="5rem" className="mb-2"></Skeleton>
                              <Skeleton height="1.5rem" width="5rem"></Skeleton>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="footer p-5 border-t border-[#EEF0F6] rounded-b-[5px] ">
                  <Skeleton height="1rem" width="7rem" className="mx-auto"></Skeleton>
                  </div>
                </div>
                {/* <div
                  id="friend-requests"
                  className="bg-white rounded-[5px] border border-[#E7EAF3B3] mb-5"
                >
                  <div className="header p-5 border-b border-[#EEF0F6] rounded-t-[5px]">
                    <h3 className="text-base text-secondary-text font-semibold">
                      Messages
                    </h3>
                  </div>
                  <div className="requests p-5 space-y-5">
                    <ul>
                      {[1, 2, 3].map((item) => (
                        <li className="mb-3">
                          <div className="flex items-center">
                            <Skeleton
                              shape="circle"
                              size="3rem"
                              className="mr-2"
                            ></Skeleton>
                            <div style={{ flex: "1" }}>
                              <Skeleton height="0.5rem" width="40%" className="mb-2"></Skeleton>
                              <Skeleton height="0.5rem" width="80%"></Skeleton>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="footer p-5 border-t border-[#EEF0F6] rounded-b-[5px] ">
                  <Skeleton height="1rem" width="7rem" className="mx-auto"></Skeleton>
                  </div>
                </div> */}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSkeleton;
