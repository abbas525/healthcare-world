import { Avatar } from "primereact/avatar";
import { useContext } from "react";
import { ModalContext } from "../../contexts/postingModal";

const NewFeed = ({ setVisible }) => {
  const {modal, setModal} = useContext(ModalContext)
  return (
    <div id="newFeed" className="componentOutline p-[15px]">
      <div className="flex items-center gap-3 justify-start">
      <Avatar image="/images/avatars/avatar.png" shape="circle" />
        <button onClick={() => setModal(true)} className="w-full  action secondary !font-normal border !border-border-input !py-2">
          <p className="text-sm text-secondary-text text-left">What’s new, Facil?</p>
        </button>
      </div>
    </div>
  );
};

export default NewFeed;
