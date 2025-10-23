import { useState } from "react";
import ProfileDropdown from "../components/feeds/ProfileDropdown";
import Header from "../components/header/Header";
import SidebarProfile from "../components/sidebars/SidebarProfile";
import EditProfileImage from "../components/profile/EditProfileImage";
import EditProfileForm from "../components/forms/EditProfileForm";
import TabTriggers from "../components/shared/TabsTriggersVertical";
import TabTriggersVertical from "../components/shared/TabsTriggersVertical";
import EditProfileForm2 from "../components/forms/EditProfileForm2";
import OptionDropdown from "../components/shared/OptionDropdown";
import LogoutConfirmation from "../components/modals/LogoutConfirmation";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Divider } from "primereact/divider";
import { TabPanel, TabView } from "primereact/tabview";
import { Sidebar } from "primereact/sidebar";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";

const AccountPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleRight, setVisibleRight] = useState(false);
  const [disable, setDisable] = useState(true);
  const [copied, setCopied] = useState(false);
  const [toggle, setToggle] = useState(false);

  const showTemplate = () => {
    confirmDialog({
      group: "templating",
      showHeader: null,
      rejectClassName: "action secondary min-w-[120px] !border-[#414141]",
      message: <LogoutConfirmation />,
    });
  };

  return (
    <div className="bg-page-grey">
      <Header />
      <div id="user-profile" className=" pt-[77px]">
        <div className="container">
          <div className="row mt-5 pb-5 gap-y-5">
            <div className="col md:w-3/12 ">
              <aside className="sticky top-[90px]">
                <div className="componentOutline md:min-h-[500px]">
                  <div className="px-5 py-[26px] border-b border-border-grey flex md:block justify-between items-center">
                    <h3 className="text-base font-semibold ">Details</h3>
                    <button onClick={()=>setToggle(prev => !prev)} className="md:hidden"><i className="pi pi-bars"></i></button>
                  </div>
                  <div className={`md:block ${toggle ? 'block' : 'hidden'}`}>
                    <TabTriggersVertical
                      showTemplate={showTemplate}
                      activeIndex={activeIndex}
                      setActiveIndex={setActiveIndex}
                      setVisibleRight={setVisibleRight}
                    />

                    <ConfirmDialog
                      group="templating"
                      pt={{
                        root: { className: "w-auto" },
                        content: { className: "!p-0 rounded-[5px]" },
                        message: { className: "!m-0" },
                        footer: {
                          className: "justify-center !px-5 pt-[4px] !gap-4",
                        },
                        acceptButton: { className: " action primary" },
                      }}
                    />
                  </div>
                </div>
              </aside>
            </div>

            <div className="col  md:w-9/12">
              <div className="componentOutline p-[30px]">
                <TabView
                  onTabChange={() => setActiveIndex(activeIndex)}
                  activeIndex={activeIndex}
                  pt={{
                    navcontent: { className: "hidden" },
                  }}
                >
                  <TabPanel>
                    <form>
                      <div className="image-section md:flex items-center justify-between">
                        <EditProfileImage />
                        <div className=" mt-5 md:mt-0">
                          <button
                            disabled={disable}
                            className={`px-5 py-2.5 rounded-[5px]  font-semibold text-base ${
                              disable
                                ? "bg-[#F3F5F9]  text-color-grey"
                                : "bg-primary text-white"
                            }`}
                          >
                            Save Changes
                          </button>
                        </div>
                      </div>
                      <Divider
                        className="!my-[30px] "
                        pt={{ content: { className: "bg-border-grey" } }}
                      />
                      <EditProfileForm />
                    </form>
                  </TabPanel>

                  {/* Change Password */}
                  <TabPanel>
                    <h3>Create New Password</h3>
                    <p className="text-secondary-text text-sm">
                      Enter your new password to complete the reset.
                    </p>

                    <form className="max-w-[60%] mt-8">
                      <div className="form-group mb-6">
                        <label htmlFor="Password" className="form-label">
                          Choose Password
                        </label>
                        <Password
                          id="Password"
                          name="password"
                          className="!block w-full"
                          placeholder="Choose Password"
                          pt={{
                            input: { className: "w-full form-input" },
                          }}
                          toggleMask
                        />
                      </div>

                      <div className="form-group mb-6">
                        <label
                          htmlFor="Confirm-Password"
                          className="form-label"
                        >
                          Confirm Password
                        </label>
                        <Password
                          id="confirmPassword"
                          name="confirmPassword"
                          className="!block w-fulll"
                          placeholder="Confirm Password"
                          pt={{
                            input: { className: "w-full form-input" },
                          }}
                          toggleMask
                        />
                      </div>
                    </form>
                  </TabPanel>
                  {/* Referrals */}
                  <TabPanel>
                    <div className="flex items-center justify-between">
                      <h3>Referrels</h3>
                      <span className="text-sm text-color-grey flex items-center gap-2">
                        12
                        <img
                          src="/images/icons/coins-icon.svg"
                          className="size-6"
                          alt="coins icon"
                        />
                      </span>
                    </div>
                    <div className="referrel  bg-white rounded-[5px] py-7">
                      <div className="main py-5 flex flex-col justify-center items-center">
                        <img
                          src="/images/pages/referrel-image.svg"
                          className="w-[240px] h-auto shrink-0 mb-8"
                        />
                        <p className="text-base text-color-grey text-center">
                          Share the code below or ask them to enter it during
                          they sign up. Earn when your friend signs up on our
                          app.
                        </p>
                      </div>
                      <div className="row justify-center">
                        <div className="col md:w-6/12">
                          <p className="flex justify-between !h-[44px] w-full !bg-[#E7EEFF] text-primary  !rounded-[5px]  dashed-bordered border-0 p-3 ">
                            1234567
                            <button
                              className="relative"
                              type="button" 
                            >
                              <i
                                className={`pi pi-copy size-[18px] text-secondary-text ${
                                  copied && "!text-gray-400"
                                }`}
                              ></i>
                              {copied && (
                                <span className="text-[10px] text-color-grey absolute left-[-6px] top-[-15px]">
                                  Copied
                                </span>
                              )}
                            </button>
                          </p>
                          <button className="text-primary text-sm text-center w-full mt-4">Share Referral Code</button>
                        </div>
                      </div>
                    </div>
                  </TabPanel>
                  {/* Help And Support */}
                  <TabPanel>
                    <EditProfileForm2 />
                  </TabPanel>
                </TabView>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
