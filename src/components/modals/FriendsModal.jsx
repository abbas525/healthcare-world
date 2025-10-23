import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import { Badge } from "primereact/badge";
import { ScrollPanel } from 'primereact/scrollpanel';
import { RadioButton } from 'primereact/radiobutton';
import { Checkbox } from "primereact/checkbox";

export const FriendsModal = ({ visible, setVisible, online, isModerator }) => {
  const chats = [
    { name: "John Smith", role: "Radiologist", key: "RAD" },
  { name: "Sarah Johnson", role: "Cardiologist", key: "CAR" },
  { name: "Emily Davis", role: "Neurologist", key: "NEU" },
  { name: "Michael Lee", role: "Pediatrician", key: "PED" }
  ];

  const [selectedChats, setSelectedChats] = useState([chats[1]]);

  const onChatsChange = (e) => {
    let _selectedChats = [...selectedChats];

    if (e.checked)
        _selectedChats.push(e.value);
    else
        _selectedChats = _selectedChats.filter(category => category.key !== e.value.key);

    setSelectedChats(_selectedChats);
};



  const headerElement = (
    <div className="flex items-center justify-between ">
      <h3 class="text-base text-secondary-text font-semibold mr-2">
        {isModerator ? 'Moderator': 'Share Post'}
      </h3>
    </div>
  );

  const footerContent = (
    <div className="actions flex gap-2.5 mt-2.5">
     {isModerator && 
      <Button
      onClick={() => setVisible(false)}
      label="Cancel"
      className=" bg-white dark:bg-white  !border-[#E7EAF3B3] text-sm !text-secondary-text !py-1 hover:bg-page-grey px-[10px]"
      pt={{
        label: { className: "!font-normal" },
      }}
    />
     }
      <Button
        label={isModerator ? 'Select' : 'Share'}
        className=" bg-primary dark:bg-primary border-primary text-sm text-white !py-1 px-[10px]"
        pt={{
          label: { className: "!font-normal" },
        }}
      />
    </div>
  );

  return (
    <div className=" flex justify-content-center">
      <Dialog
        visible={visible}
        modal
        header={headerElement}
        footer={footerContent}
        style={{ width: "auto" }}
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        className=""
        pt={{
          header: {
            className: "!items-start !p-5 border-b border-border-grey",
          },
          footer: { className: "!p-5 !border-t border-border-grey" },
          content: { className: "!px-5 xss:w-[330px] sm:w-[420px] !pb-5" },
          closeButton: { className: "focus:shadow-none" },
        }}
      >
        <div className="mt-[14px]">
          <form className="flex items-center relative ml-auto">
            <InputText
              placeholder="Search"
              className="focus:shadow-none h-[40px] form-input placeholder:text-[#414141] !pr-8"
            />

            <button type="submit" className="absolute right-[10px]">
              <img src="/images/icons/search.svg" alt="search icon" />
            </button>
          </form>

          <div className="mt-4">
           
            <ScrollPanel style={{ width: '100%', height: '280px' }}
            pt={{
                barY: {className:"!w-[5px] !bg-gray-300 !right-[-101%]"}
            }}
            >
             <div className="space-y-5 mt-4 pr-2">
             {chats.map((chat) => {
                return (
                  <div key={chat.key} className="flex items-center">
                    <div className="ml-2 flex-shrink-0">
                      <Link to="#" className="relative">
                        <img
                          src="/images/avatars/avatar.png"
                          className="w-[44px] h-[44px]"
                          alt="profile image"
                        />
                        {online && <Badge className="bg-[#00D692] min-w-[8px] h-[8px] leading-[8px] absolute right-0 bottom-0.5 border border-white"></Badge>}
                      </Link>
                    </div>
                    <div className="ml-3">
                      <Link to="#">
                        <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
                          {chat.name}
                        </h3>
                      </Link>
                      <p className="text-[13px] text-color-grey leading-[20px] tracking-tight ">
                      {chat.role}
                      </p>
                      <p className="text-[13px] text-secondary-text leading-[20px] tracking-tight ">
                      Cardiology Heart Fail
                      </p>
                    </div>
                    {isModerator ? (
                        <RadioButton className="ml-auto !size-8 " inputId={chat.key} name="chat" value={chat} onChange={(e) => setSelectedChats(e.value)} checked={selectedChats.key === chat.key} 
                        pt={{
                          input:{className:"cursor-pointer focus:!shadow-none"}
                        }}
                        />
                    ):(
                        <Checkbox
                      className="ml-auto"
                      onChange={onChatsChange} 
                      inputId={chat.key}
                      name="chat"
                      value={chat}
                      checked={selectedChats.some(
                        (item) => item.key === chat.key
                      )}

                      pt={{
                        box:{className:"!size-5 !rounded-[5px] "}
                      }}
                    />
                    )}
                    
                     
                  </div>
                );
              })}
             </div>
              </ScrollPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
