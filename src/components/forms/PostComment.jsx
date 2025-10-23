import { InputTextarea } from "primereact/inputtextarea";
import { useRef, useState } from "react";
import { FileUpload } from "primereact/fileupload";

const PostComment = ({ isReply }) => {
  const [value, setValue] = useState("");
  const [attachment, setAttachment] = useState([]);
  const onUpload = () => {
    alert("Image Uploaded");
  };
  const fileInputRef = useRef(null);
  const handleRemove = (e) => {
    e.preventDefault();

    setAttachment([]);
    fileInputRef.current.clear();
 }


 console.log('attachment:', attachment);
 

  return (
    <>
      <form className="w-full ">
        <div
          className={`relative ${isReply ? "" : "!border-t !border-[#EEF0F6]"}`}
        >
          <InputTextarea
            className={`w-full resize-none ${
              isReply
                ? " border border-border-input  !rounded-[5px] text-[12px] flex items-center justify-between px-3 py-[8px]"
                : "p-[23px] !rounded-none text-[12px]  !border-none focus:shadow-none !focus:outline-none"
            }`}
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Add a comment..."
          />
          <div
            className={`absolute flex gap-[10px] right-3 top-[10px] ${
              !isReply && "!right-[23px] !top-6"
            }`}
          >
            <button
              type="button"
              onClick={() => fileInputRef.current.getInput().click()}
            >
              <img src="/images/icons/img-placeholder.svg" />
            </button>
            <FileUpload
              ref={fileInputRef}
              onSelect={(e) => setAttachment(e.files)}
              chooseLabel="Upload"
              className="uploadBtn cursor-pointer hidden"
              mode="basic"
              name="demo[]"
              url="/api/upload"
              accept="image/*"
              maxFileSize={1000000}
              onUpload={onUpload}
            />
            <button>
              <img src="/images/icons/send-icon.svg" alt="send icon" />
            </button>
          </div>
        </div>
        {attachment.length > 0 && (
          <div className={`${isReply ? 'pb-[23px] mt-[10px]': 'p-[23px] pt-0'} `}>
            <div className="relative w-[80px]">
            <img src={attachment[0].objectURL} className="w-auto h-full border border-border-input rounded-[5px]" />
            <button className="size-5 absolute top-0 right-0 rounded-full bg-secondary-text flex items-center justify-center" onClick={(e) => handleRemove(e)}>
            
              <i
                className="pi pi-times text-white"
                style={{ fontSize: "11px" }}
              ></i>
            </button>
            </div>
          </div>
        )}
      </form>
    </>
  );
};

export default PostComment;
