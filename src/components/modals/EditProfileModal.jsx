import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { RadioButton } from "primereact/radiobutton";
import { Button } from "primereact/button";
export const EditProfileModal = ({ visible, setVisible, title, content }) => {

  console.log('content:', content);
  

  const footerContent = (
    <div className="actions flex  ">
      <Button
       onClick={() => setVisible(false)}
        label="Save"
        className=" !bg-primary dark:bg-primary border-primary text-sm text-white !py-1 px-[15px]"
        pt={{
          label: { className: "!font-normal" },
        }}
      />
    </div>
  );


  return (
    <div className=" flex justify-content-center">
      <Dialog
      draggable={false}
        visible={visible}
        modal
        header={<h3 className="text-base font-medium">{title}</h3>}
        footer={footerContent}
        className="w-[80vw] sm:w-[550px]"
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        pt={{
          header: {
            className: "  !p-5  border-b border-[#E7EAF3B3] leading-none",
          },
          footer: { className: "!p-5 !border-t border-border-grey !bg-[#FCFCFC]" },
          content: { className: "!px-5 pt-5" },
          closeButton: { className: "focus:!shadow-none" },
        }}
      >
       {content}
      </Dialog>
    </div>
  );
};
