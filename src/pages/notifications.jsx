import { ScrollPanel } from "primereact/scrollpanel";
import Header from "../components/header/Header";
import SidebarProfile from "../components/sidebars/SidebarProfile";
import SingleNotification from "../components/shared/SingleNotification";

const NotificationsPage = () => {
    return (
        <div className="bg-page-grey">
          <Header />
    
          <div id="messages" className="mt-5 pb-5  pt-[77px]">
            <div className="container">
              <div className="row">
                <div className="col md:w-3/12">
                    <aside>
                        <SidebarProfile />
                    </aside>
                </div>

                <div className="col md:w-9/12 md:!px-2.5">
                  <main className="bg-white rounded-[5px] border border-[#E7EAF3B3] ">
                    <div className="header px-5 py-8 border-b border-[#EEF0F6] rounded-t-[5px]">
                      <h1 class="text-lg text-secondary-text font-semibold">
                      Notifications
                      </h1>
                    </div>
                    <ScrollPanel style={{ width: "100%", height: "400px" }}>
                      <div className="px-5 ">
                        <SingleNotification isPage={true}/>
                        <SingleNotification isPage={true}/>
                        <SingleNotification isPage={true}/>
                        <SingleNotification isPage={true}/>
                      </div>
                    </ScrollPanel>
                  </main>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
}
 
export default NotificationsPage;