import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import SignupOTP from "../forms/auth/SignupOTP";
export const OTPModal = ({visible ,setVisible}) => {
 
 
  return (
    <div className=" flex justify-content-center">

      <Dialog
        visible={visible}
        modal 
        style={{ width: "auto" }}
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        pt={{
          header: { className: "!items-start !px-5 pt-[30px] pb-0   leading-none" },
          footer:{className:"!p-5 !border-t border-border-grey"},
          content:{className:"!px-0"},
          closeButton:{className:"focus:!shadow-none"}

        }}
      >
        <SignupOTP isModal={true}/>
      </Dialog>
    </div>
  );
};


