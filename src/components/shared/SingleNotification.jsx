import { Avatar } from "primereact/avatar";
import { Link } from "react-router-dom";

const SingleNotification = ({isPage}) => {
  return (
    <div className="single-request px-5 py-6">
      <Link to="#" className="flex gap-[15px] items-start">
        <div className="flex-shrink-0">
          <Avatar
            image="/images/avatars/avatar.png"
            shape="circle"
            className={isPage ? 'w-[44px] h-[44px]' : 'w-[38px] h-[38px]'}
          />
        </div>
        <div>
          <p className="text-[14px] text-secondary-text leading-tight mb-1">
            <span className="text-[15px] font-medium">Steve Rogers</span> is simply dummy text of the printing and someone ...
          </p>
          <p className="text-[12px] text-color-grey tracking-tight">
            <span>16</span> minutes ago
          </p>
        </div>
      </Link>
    </div>
  );
};

export default SingleNotification;
