import React, { useState, useRef, useEffect } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Avatar } from "primereact/avatar";
import { Link } from "react-router-dom";
import { ScrollPanel } from "primereact/scrollpanel";
import { SpeedDial } from "primereact/speeddial";
import { FileUpload } from "primereact/fileupload";
import { InputTextarea } from "primereact/inputtextarea";
import { OverlayPanel } from 'primereact/overlaypanel';
import PrivacyOptions from '../feeds/PrivacyOptions'
import { TieredMenu } from 'primereact/tieredmenu';

const PostModal = ({ visible, setVisible }) => {
  const [value, setValue] = useState("");
  const fileInputRef = useRef(null);
  const options = useRef(null);
  const [option, setOption] = useState('Anyone');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    {open &&
        document.body.classList.add('overflow-hidden'); 
    }

    return () => {
        document.body.classList.remove('overflow-hidden');  // Cleanup on component unmount
    };
}, [open]);



  //Floating Buttons
  const items = [
    {
      label: "Image",
      icon: "pi pi-image text-[24px]",
      command: () => {
        fileInputRef.current.getInput().click();
        console.log(fileInputRef.current.getInput());
      },
      disabled: true,
    },
    {
      label: "Video",
      icon: "pi pi-video text-[24px]",
    },
    {
      label: "Video",
      icon: <img src="/images/icons/webinar-white.svg" />,
    },

    {
      label: "attachment",
      icon: "pi pi-paperclip text-[24px]",
    },
  ];

  //Modal Header
  const headerElement = (
    <div className="inline-flex items-center  gap-[12px]">
      <div className="flex-shrink-0">
        <Link to="#">
          <img
            src="/images/avatars/avatar.png"
            className={"w-10 h-10"}
            alt="profile image"
          />
        </Link>
      </div>
      <div>
        <Link to="#">
          <h3 className="text-[18px] font-normal text-secondary-text ">
            Facil Nelson
          </h3>
        </Link>
        <button onClick={(e) => {options.current.toggle(e); setOpen(!open)}} type="button" className="text-[13px] text-color-grey !font-normal leading-none tracking-tight flex items-baseline">
         
            <img src="/images/icons/globe.svg" />
          
          <span className="mx-1.5 ">
          {option}
          </span>
          <i className="pi pi-angle-down"></i>
        </button>
      </div>
    </div>
  );

  const footerContent = (
    <div>
      <Button
        label="Post"
        onClick={() => setVisible(false)}
        autoFocus
        className="action primary !min-w-[auto] !px-[15px] !py-[6px] "
        pt={{
          label: { className: "!text-sm !font-normal" },
        }}
      />
    </div>
  );


  const handleChange = (e, setOption) => {
    setOption(e.value)
    options.current.hide(e)
}


  return (
    <div className=" flex justify-content-center">
      
      <Dialog
        visible={visible}
        draggable={false}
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
        
        
        <form>
          <ScrollPanel style={{ width: "100%", height: "300px" }}>
            <div>
             <InputTextarea
                autoResize
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="resize-none rounded-none border-none focus:shadow-none w-full h-full"
                placeholder="What do you want to talk about?"
              />
               <div className="relative inline-block">
                <img src="/images/pages/post.jpg" className="w-full h-auto" />
                <button
                    className="absolute top-0 right-0 m-2 bg-white rounded-full p-1 shadow-lg"
                    
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 " fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
            </button>
        </div>
             </div>
          </ScrollPanel>

          <OverlayPanel ref={options} className={`!border !border-border-input !border-opacity-50 before:!border`}>
          <PrivacyOptions option={option} setOption={setOption} handleChange={handleChange}/>
        </OverlayPanel>
        </form>
        <SpeedDial
          show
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

        <FileUpload
          style={{ display: "none" }}
          ref={fileInputRef}
          mode="basic"
          name="demo[]"
          url="/api/upload"
          accept="image/*"
          maxFileSize={1000000}
        />
      </Dialog>
    </div>
  );
};

export default PostModal;
