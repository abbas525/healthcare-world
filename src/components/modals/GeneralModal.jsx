import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
export const GeneralModal = ({visible ,setVisible, headerElement, footerContent, children}) => {
  const [value, setValue] = useState('');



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
        pt={{
          header: { className: "!items-start !px-5 pt-[30px] pb-6 border-b border-[#E7EAF3B3] leading-none" },
          footer:{className:"!p-5 !border-t border-border-grey"},
          content:{className:"!px-5"},
          closeButton:{className:"focus:!shadow-none"}

        }}
      >
        {children}
      </Dialog>
    </div>
  );
};


