import { InputTextarea } from "primereact/inputtextarea";
import { forwardRef, useRef, useState } from "react";
import { Menu } from "primereact/menu";
import { FileUpload } from "primereact/fileupload";
import { ProgressBar } from 'primereact/progressbar';
import { ScrollPanel } from 'primereact/scrollpanel';

const SendMessage = forwardRef(({ isMobile, setAttachment }, ref) => {
  const [value, setValue] = useState("");
  // const fileInputRef = useRef(null);
  const menuLeft = useRef(null);





  const items = [
    {
      label: "Photo/Video",
      icon: <img src="/images/icons/image-dark.svg" className="size-5 mr-2" />,
      command: () => {
        ref.current.getInput().click();
      },
    },
    {
      label: "Attachment",
      icon: "pi pi-paperclip",
      command: () => {
        ref.current.getInput().click();
      },
    },
  ];

  const options = (
    <div className="rounded-b-[5px]  w-[165px] p-[14px] space-y-4">
      <button type="button" className="flex items-center gap-2  w-full">
        <img src="/images/icons/delete-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Delete Chat</p>
      </button>
      <button type="button" className="flex items-center gap-2 w-full">
        <img src="/images/icons/pin.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Pinned Messages</p>
      </button>
    </div>
  );

  return (
    <>
      {!isMobile ? (
        <>
          {/* <div className="absolute mx-auto bottom-[135px] z-[999] w-[calc(100%-20px)] left-[10px]">
          <ScrollPanel  style={{ width: '100%', height: '144px' }} pt={{barY:{className:"!w-[5px] bg-gray-400"}, content:{className:"grid items-end"}}}>
            {attachment.map((file, index) => (
              <div className="flex gap-4 w-full bg-white p-3 border-t border-border-input last:border-b">
              <img src={file.objectURL} className="size-8" />
              <div className="flex-1">
                <p className="text-secondary-text text-xs font-medium">
                  {file.name} - {" "}
                  <span className="text-color-grey">{Math.floor(file.size/1024)} KB</span>
                </p>
                
                <div>
                <span className="text-xs text-primary font-medium">Uploading...</span>
                <ProgressBar value={50} className="!h-[6px]" pt={{label:{className:"hidden"}}}></ProgressBar>
                </div>
              </div>
              <button onClick={(e) => handleRemove(e, index)}>
                <i className="pi pi-times"></i>
              </button>
            </div>
            ))}
            </ScrollPanel>
            <div className="flex gap-4 w-full bg-white p-3 border-t border-border-input last:border-b">
              <img src="/images/icons/document-text.svg" className="size-8" />
              <div className="flex-1">
                <p className="text-secondary-text text-xs font-medium">
                  frontend_developers.pdf -{" "}
                  <span className="text-color-grey">200KB</span>
                </p>
                <p className="text-secondary-text text-xs">Attached</p>
              </div>
              <button>
                <i className="pi pi-times"></i>
              </button>
            </div> 
          </div> */}

          <div className="flex gap-3">
            <button
              onClick={(event) => menuLeft.current.toggle(event)}
              className="p-[15px] h-12 w-12 rounded-[5px] border border-border-grey] leading-none bg-white hover:bg-page-grey"
            >
              <i className="pi pi-plus text-secondary-text"></i>
            </button>
            <form className="w-full flex gap-3">
              <InputTextarea
                className="w-full text-xs !rounded-[5px] text-[12px] resize-none leading-[22px]"
                rows={1}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Type a message here"
              />
              <button type="button" className="action primary">
                Send
              </button>
            </form>
          </div>
        </>
      ) : (
        <div className="w-full">
          {/* <div className="absolute mx-auto bottom-[52px] z-[999] w-[calc(100%-20px)] left-[10px]">
          <ScrollPanel  style={{ width: '100%', height: '144px' }} pt={{barY:{className:"!w-[5px] bg-gray-400"}, content:{className:"grid items-end"}}}>
            {attachment.map((file) => (
              <div className="flex gap-4 w-full bg-white p-3 border-t border-border-input last:border-b">
              <img src={file.objectURL} className="size-8" />
              <div className="flex-1">
                <p className="text-secondary-text text-xs font-medium">
                  {file.name} - {" "}
                  <span className="text-color-grey">{Math.floor(file.size/1024)} KB</span>
                </p>
               
                <div>
                <span className="text-xs text-primary font-medium">Uploading...</span>
                <ProgressBar value={50} className="!h-[6px]" pt={{label:{className:"hidden"}}}></ProgressBar>
                </div>
              </div>
              <button>
                <i className="pi pi-times"></i>
              </button>
            </div>
            ))}
            </ScrollPanel>
            </div> */}
          <form className="flex gap-1">
            <button
              type="button"
              onClick={(event) => menuLeft.current.toggle(event)}
              className=" w-12 leading-none hover:bg-page-grey shrink-0"
            >
              <i className="pi pi-plus text-secondary-text"></i>
            </button>
            <InputTextarea
              className="w-full text-xs !rounded-[5px] text-[12px] resize-none !border-none leading-[22px] focus:shadow-none"
              rows={1}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Type a message here"
            />
            <button type="button">
              <img src="/images/icons/send-icon.svg" />
            </button>
          </form>
        </div>
      )}

      <Menu
        model={items}
        popup
        ref={menuLeft}
        id="popup_menu_left"
        className="!py-0"
        pt={{
          action: { className: "!p-0" },
          menu: { className: "px-[14px] py-3 " },
          icon: { className: "size-5" },
          content: { className: "bg-white hover:bg-white" },
          label: { className: "text-[13px]" },
          menuitem: {
            className: "py-[2px] hover:bg-white rounded-md mb-[14px] last:mb-0",
          },
        }}
      />
      <FileUpload
        multiple
        onSelect={(e)=> setAttachment(e.files)
        }
        style={{ display: "none" }}
        ref={ref}
        mode="basic"
        name="demo[]"
        url="/api/upload"
        accept="image/*"
        maxFileSize={1000000}
      />
    </>
  );
})

export default SendMessage;
