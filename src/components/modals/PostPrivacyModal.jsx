import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { ScrollPanel } from "primereact/scrollpanel";
import { SpeedDial } from "primereact/speeddial";
const GeneralPostModal = ({
  visible,
  setVisible,
  items,
  children
}) => {

  const headerElement = (
    <div className="inline-flex items-center gap-[12px]">
      <div className="flex-shrink-0">
        <Link to="#">
          <img
            src={user?.profilePicUrl}
            className={"w-10 h-10"}
            alt="profile image"
          />
        </Link>
      </div>
      <div>
        <Link to="#">
          <h3 className="text-[18px] font-normal text-secondary-text ">
            {user.username}
          </h3>
        </Link>
        <p className="text-[13px] text-color-grey !font-normal leading-none tracking-tight flex items-baseline">
          <span className="mr-1.5 ">
            <img src={globe} />
          </span>
          {user.userType}
        </p>
      </div>
    </div>
  );

  const footerContent = (
    <>
      {state && (
        <ProgressBar
          className="w-[40%] !h-4 mb-3"
          value={progress} // You can update this dynamically if needed
          pt={{ label: { className: "text-[13px]" } }}
        />
      )}
      <Button
        disabled={state}
        label={state ? "Posting..." : "Post"}
        onClick={() => {
          console.log(state);

          // Call onSubmit when the button is clicked
          onSubmit();
          // Hide modal after submission
        }}
        autoFocus
        className="action primary !min-w-[auto] !px-[15px] !py-[6px] "
        pt={{
          label: { className: "!text-sm !font-normal" },
        }}
      />
    </>
  );
  
  return (
    <div className=" flex justify-content-center">
      <Dialog
        visible={visible}
        modal
        header={headerElement}
        footer={footerContent}
        style={{ width: "46rem" }}
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        pt={{
          header: { className: "!items-start !p-5" },
          footer: { className: "!p-5 !border-t border-border-grey" },
          content: { className: "!px-5" },
        }}
      >
         <ScrollPanel style={{ width: "100%", height: "300px" }}>
          <div className="space-y-3">{children}</div>
        </ScrollPanel>
        <SpeedDial
          model={items}
          direction="left"
          style={{ top: "calc(50% + 6rem)", right: "20px" }}
          buttonClassName="!hidden"
          pt={{
            menuitem: {
              className: "!opacity-100 visible scale-100 pointer-events-auto",
            },
          }}
        />
      </Dialog>
    </div>
  );
};

export default GeneralPostModal;
