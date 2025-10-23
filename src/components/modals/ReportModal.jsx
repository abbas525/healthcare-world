import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import { RadioButton } from "primereact/radiobutton";
import { Button } from "primereact/button";
import { ScrollPanel } from 'primereact/scrollpanel';
export const ReportPost = ({ visible, setVisible }) => {

  const options = [
    { name: "Harassment", key: "Ha" },
    { name: "Fraud or Scam", key: "F" },
    { name: "Self Harm", key: "S" },
    { name: "Misinformation", key: "M" },
    { name: "Hateful Speech", key: "H" },
  ];
  const [selectedOption, setSelectedOption] = useState(options[0]);

  const footerContent = (
    <div className="actions flex  ">
      <Button
      onClick={() => setVisible(false)}
        label="Submit Report"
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
      draggable={false}
        visible={visible}
        modal
        header={<h3 className="text-base font-medium">Report this post</h3>}
        footer={footerContent}
        style={{ width: "auto" }}
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        pt={{
          header: {
            className: "  !p-5  border-b border-[#E7EAF3B3] leading-none",
          },
          footer: { className: "!p-5 !border-t border-border-grey !bg-[#FCFCFC]" },
          content: { className: "!px-5" },
          closeButton: { className: "focus:!shadow-none" },
        }}
      >
        <div className="bg-white  w-[80vw] sm:w-[60vw] md:w-[550px]">
          <p className="text-sm font-medium py-5">
            Why are you reporting this?
          </p>
          <div className="options ">
          <ScrollPanel style={{ width: '100%', height: '300px' }}
          pt={{
            barY:{className:"!right-[-100%] !bg-gray-300 !w-[5px]"}
          }}
          >
          {options.map((option) => (
            <div className="flex items-center justify-between mt-5 first:mt-0">
              <span className="text-sm">{option.name}</span>

              <RadioButton
                className="!size-8"
                inputId={option.key}
                name='option'
                value={option}
                onChange={(e) => setSelectedOption(e.value)}
                checked={selectedOption.key === option.key}
                pt={{
                  input: { className: "cursor-pointer focus:!shadow-none" },
                }}
              />
            </div>
          ))}
            </ScrollPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
