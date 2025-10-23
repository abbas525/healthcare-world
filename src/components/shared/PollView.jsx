import { ProgressBar } from "primereact/progressbar";
import PollProgress from "../forms/PollProgress";
import GeneralPostModal from "../modals/GeneralPostModal";
import CreatePoll from "../forms/CreatePoll";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { Button } from "primereact/button";
import { ModalContext } from "../../contexts/postingModal";
import ForumModal from "../modals/ForumModal";
import PostAuthor from "./PostAuthor";
const PollView = () => {
  return (
    <>
     <PostAuthor />
      
      <div className="content mt-[18px]">
      <p className="text-sm text-secondary-text leading-[18.2px] mb-6">
        How often do you schedule and attend routine check-ups with your primary
        physician, and what factors influence your decision to seek medical
        care?
      </p>
      <div className=" border border-border-grey  p-5">
        <PollProgress />
      </div>
      </div>

      
    </>
  );
};

export default PollView;
