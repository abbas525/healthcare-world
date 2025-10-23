import { Link } from "react-router-dom";
import UserProfile from "../profile/UserProfile";

const FriendCard = ({cardType}) => {
  return (
    <div className="componentOutline">
      <div className="py-6 px-9">
        <UserProfile />

        {cardType}


      </div>
      <div className="text-base font-medium text-secondary-text p-[18px] text-center componentOutline !rounded-t-none !bg-[#F9F9F9F9]">
        <Link to="#">
            View Profile
       </Link>
        </div>
    </div>

  );
};

export default FriendCard;
