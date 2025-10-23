import { Link } from "react-router-dom";

const PostAuthor = ({size, trigger}) => {
  
  return (
    <div className="author flex gap-3 items-center">
      <div className="flex-shrink-0">
        <Link to="#">
        <img
          src="/images/avatars/avatar.png"
          className={size ? size : "w-10 h-10"}
          alt="profile image"
        />
        </Link>
      </div>
      <div>
        <Link to="#">
        <h3 className="text-[15px] font-medium text-secondary-text leading-tight">
        Veronica Bless
        </h3>
        </Link>
        <p className="text-[13px] text-color-grey leading-[20px] tracking-tight flex items-center">
         Urologist
          <span className="bg-color-grey size-[3px] inline-block rounded-full mx-1.5"></span>
           1hr ago
           <span className="mx-1.5"><img src="/images/icons/globe.svg" /></span> 
        </p>
      </div>
      <div className="ml-auto">
       <button type="button" onClick={(e) => trigger.current.toggle(e)}>
           <i className="pi pi-ellipsis-v text-color-grey"></i>
       </button>
      </div>
    </div>
  );
};

export default PostAuthor;
