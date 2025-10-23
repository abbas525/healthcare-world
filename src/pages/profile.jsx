import SinglePost from "../components/feeds/SinglePost";
import Header from "../components/header/Header";
import ProfileHeader from "../components/profile/ProfileHeader";
import UserPosts from "../components/profile/UserPosts";
import UserDetails from "../components/shared/UserDetails";
import React, { useEffect, useRef, useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import { Button } from "primereact/button";
import { classNames } from "primereact/utils";
import TabsTriggerHorizontal from "../components/shared/TabsTriggerHorizontal";
import LogoutConfirmation from "../components/modals/LogoutConfirmation";
import AboutProfile from "../components/profile/AboutProfile";
import ExperienceProfile from "../components/profile/ExperienceProfile";
import EducationProfile from "../components/profile/EducationProfile";
import InterestProfile from "../components/profile/InterestProfile";
import { EditProfileModal } from "../components/modals/EditProfileModal";
import { InputTextarea } from 'primereact/inputtextarea';


const UserProfilePage = () => {
  const [value, setValue] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState(null)
  const [content, setContent] = useState(null);

  const handleModal = (title, contentTemplate) => {

    setContent(contentTemplate);
    setTitle(title);
    setModal(true);

  }

const sidebar = useRef(null);
const sideCol = useRef(null);

useEffect(() => {
  const handleScroll = () => {
    const sidebarHeight = sidebar.current.offsetHeight;
    const scrollPos = window.scrollY;

    const colWidth = sideCol.current.offsetWidth;

    if(scrollPos >= (sidebarHeight-220)){
      console.log('Matched:');
      sidebar.current.classList.add('sidebar-fixed');
      sidebar.current.style.width = `${colWidth-30}px`  
    } else {
      sidebar.current.classList.remove('sidebar-fixed') 
    }
    
    
  }

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
},[])

  const userActions = (
    <>
      <button className="action secondary !px-2 !py-2 border !border-[#E7EAF3B3]">
        <img src="/images/icons/edit-icon.svg" alt="edit" />
      </button>
      <button className="action secondary !px-2 !py-2 border !border-[#E7EAF3B3]">
        <img src="/images/icons/setting-gear.svg" alt="setting" />
      </button>
    </>
  );

  const randomUserActions = (
    <>
      <button className="action primary !text-sm !font-medium !py-[11px] !px-4 !min-w-[128px]">
        Add Friend
      </button>
      <button className="action secondary !text-sm !font-medium !py-[11px] !px-4 !min-w-[128px] border !border-[#414141]">
        Message
      </button>
    </>
  );

  return (
    <div className="bg-page-grey">
      <Header />
      <div id="user-profile" className=" pt-[77px]">
        <section className="bg-white">
          <ProfileHeader actions={userActions} />

          {/* Tabs Header */}
          <TabsTriggerHorizontal
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </section>

        <div className="container">
          <div className="row mt-5 pb-5 gap-y-5">
            <div className="col sm:w-5/12 " ref={sideCol}>
              <form className="space-y-5" ref={sidebar}>
              <div className="componentOutline">
               <AboutProfile handleModal={handleModal}/>
              </div>

              <div className="componentOutline">
              <ExperienceProfile handleModal={handleModal}/>
              </div>

              <div className="componentOutline">
                <EducationProfile handleModal={handleModal}/>
                
              </div>

              <div className="componentOutline">
                <InterestProfile />
              </div>

              <EditProfileModal visible={modal} setVisible={setModal} title={title} content={content}/>
              </form>


            </div>

            <div className="col sm:w-7/12 ">
              <TabView
                activeIndex={activeIndex}
                onTabChange={(e) => setActiveIndex(e.index)}
                pt={{
                  navcontent: { className: "hidden" },
                }}
              >
                <TabPanel>
                  <div className="space-y-2.5">
                    <UserPosts />
                  </div>
                </TabPanel>
                <TabPanel>
                  <p className="m-0">
                    Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium doloremque laudantium, totam rem
                    aperiam, eaque ipsa quae ab illo inventore veritatis et
                    quasi architecto beatae vitae dicta sunt explicabo. Nemo
                    enim ipsam voluptatem quia voluptas sit aspernatur aut odit
                    aut fugit, sed quia consequuntur magni dolores eos qui
                    ratione voluptatem sequi nesciunt. Consectetur, adipisci
                    velit, sed quia non numquam eius modi.
                  </p>
                </TabPanel>
                <TabPanel>
                  <p className="m-0">
                    At vero eos et accusamus et iusto odio dignissimos ducimus
                    qui blanditiis praesentium voluptatum deleniti atque
                    corrupti quos dolores et quas molestias excepturi sint
                    occaecati cupiditate non provident, similique sunt in culpa
                    qui officia deserunt mollitia animi, id est laborum et
                    dolorum fuga. Et harum quidem rerum facilis est et expedita
                    distinctio. Nam libero tempore, cum soluta nobis est
                    eligendi optio cumque nihil impedit quo minus.
                  </p>
                </TabPanel>
              </TabView>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
