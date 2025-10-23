import { Avatar } from "primereact/avatar";

const ForumMessage = ({currentUser}) => {
    return (
        <div className="flex items-end gap-[13px] sm:max-w-[90%] mr-auto">
          <Avatar
            image="/images/avatars/avatar.png"
            shape="circle"
            className="shrink-0 w-[30px] h-[30px]"
          />
          <div className="message-col">
            <div className={`p-2.5 rounded-[5px] text-[13px] text-end rounded-bl-none ${currentUser ? 'bg-primary text-white' : 'text-secondary-text bg-[#EDEDED]'}`}>
              <p className="text-start">
              That’s very nice place! you guys made a very good decision. Can’t wait to go on vacation!
              </p>
              <span className={`text-xs ${currentUser ? 'text-white' : 'text-bg-grey'}`}>08:21</span>
            </div>
    
          </div>
        </div>
      );
}
 
export default ForumMessage;