import { ScrollPanel } from "primereact/scrollpanel";
import { Skeleton } from "primereact/skeleton";
const SkeletonMessages = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col  sm:w-5/12 lg:w-4/12">
          <aside className="bg-white rounded-[5px] border border-[#E7EAF3B3] h-full">
            <div className="header p-5 border-b border-[#EEF0F6] rounded-t-[5px] flex justify-between">
              <Skeleton width="10rem" height="1rem" className="mb-2"></Skeleton>
              <Skeleton width="2rem" height="1rem" className="mb-2"></Skeleton>
            </div>
            <div className="card">
              <div className="border-round border-1 surface-border p-4">
                <ScrollPanel
                  style={{ width: "100%", height: "calc(100vh - 206px)" }}
                  className="h-[calc(100vh-95px) sm:h-[470px]]"
                  pt={{
                    barY: { className: "bg-[#DFDFDF]" },
                  }}
                >
                  <ul className="m-0 p-0 list-none w-[92%]">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <li className="mb-5 last:mb-0">
                        <div className="flex items-center">
                          <Skeleton
                            shape="circle"
                            size="4rem"
                            className="mr-2"
                          ></Skeleton>
                          <div style={{ flex: "1" }}>
                            <Skeleton width="100%" className="mb-2"></Skeleton>
                            <Skeleton width="75%"></Skeleton>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollPanel>
              </div>
            </div>
          </aside>
        </div>

        <div className="col sm:w-7/12  lg:w-8/12 md:!px-2.5 hidden sm:block">
          <main className="bg-white rounded-[5px] border border-[#E7EAF3B3] ">
            <div className="px-5 py-4 border-b border-[#EEF0F6] rounded-t-[5px]">
              <div className="flex items-center">
                <Skeleton
                  shape="circle"
                  size="4rem"
                  className="mr-2"
                ></Skeleton>
                <div>
                  <Skeleton width="10rem" className="mb-2"></Skeleton>
                  <Skeleton width="5rem" className="mb-2"></Skeleton>
                </div>
                <Skeleton height="2rem" width="0.5rem" className="mb-2 ml-auto"></Skeleton>
              </div>
            </div>

            <ScrollPanel
              style={{
                width: "100%",
                height: "calc(100vh - 302px)",
              }}
            >
              <div className="px-5 py-5 space-y-5 grid items-end ">
                <div className="flex items-center gap-[13px] sm:max-w-[70%] mr-auto">
                  <Skeleton
                    shape="circle"
                    size="4rem"
                    className="mr-2 shrink-0"
                  ></Skeleton>
                  <div>
                    <Skeleton width="14rem" height="3rem"></Skeleton>
                    <Skeleton
                      width="2rem"
                      height="0.5rem"
                      className="mb-2"
                    ></Skeleton>
                  </div>
                </div>
                <div className="flex items-center gap-[13px] sm:max-w-[70%] mr-auto">
                  <Skeleton
                    shape="circle"
                    size="4rem"
                    className="mr-2 shrink-0"
                  ></Skeleton>
                  <div>
                    <Skeleton width="14rem" height="3rem"></Skeleton>
                    <Skeleton
                      width="2rem"
                      height="0.5rem"
                      className="mb-2"
                    ></Skeleton>
                  </div>
                </div>
                
                <div className="flex items-center gap-[13px] sm:max-w-[70%] ml-auto">
                  <div className="flex flex-col items-end">
                    <Skeleton width="14rem" height="3rem"></Skeleton>
                    <Skeleton
                      width="2rem"
                      height="0.5rem"
                      className="mb-2"
                    ></Skeleton>
                  </div>
                </div>
               
              </div>
            </ScrollPanel>

            <div className="footer py-4 px-5 bg-[#F8FAFD] border-t border-border-grey">
            <div className="flex mb-3 items-center">
                <Skeleton
                  size="3rem"
                  className="mr-2"
                ></Skeleton>
               
                  <Skeleton height="3rem" width="35rem" className="mb-2"></Skeleton>
                  <Skeleton height="3rem" width="7rem" className="mb-2 ml-auto"></Skeleton>
              
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SkeletonMessages;
