import { Link } from "react-router-dom";
import PostAuthor from "../shared/PostAuthor";
import { Image } from "primereact/image";
import PostInteraction from "../shared/PostInteractions";
import PostComment from "../forms/PostComment";
import PostContent from "../shared/PostContent";
import CommentModal from "../modals/CommentModal";
import { useState, useRef, useContext } from "react";
import OptionDropdown from "../shared/OptionDropdown";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import Confirm from "../modals/Confirm";
import PostModal from "../modals/PostModal";
import { ModalContext } from "../../contexts/postingModal";
import { ReportPost } from "../modals/ReportModal";

const SinglePost = ({ isModal }) => {
  const {modal, setModal } = useContext(ModalContext)
  const [visible, setVisible] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const op = useRef(null);
  const confirmDelete = () => {
    confirmDialog({
      group: "templating",
      showHeader: null,
      rejectClassName: "action secondary min-w-[120px] !border-[#414141]",
      message: (
        <Confirm message="Are you sure you want to Delete this post? " />
      ),
    });
  };


  const options = (
    <div className="rounded-b-[5px]  w-[165px] p-[14px] space-y-4">
      <button type="button" onClick={() => setModal(true)} className="flex items-center gap-2 w-full">
        <img src="/images/icons/edit-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Edit Post</p>
      </button>
      <button
        type="button"
        onClick={confirmDelete}
        className="flex items-center gap-2  w-full"
      >
        <img src="/images/icons/delete-post.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Delete Post</p>
      </button>
      <button type="button" className="flex items-center gap-2 w-full">
        <img src="/images/icons/share.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Share</p>
      </button>
      <button type="button" onClick={() => setReportModal(true)} className="flex items-center gap-2  w-full">
        <img src="/images/icons/report-icon.svg" className="size-[16px]" />
        <p className=" leading-none text-[13px]">Report</p>
      </button>
    </div>
  );

  return (
    <>
      <PostAuthor trigger={op} />
      <OptionDropdown ref={op} children={options} top={false} />
      <ReportPost visible={reportModal} setVisible={setReportModal}/>
      <ConfirmDialog
        group="templating"
        pt={{
          root: { className: "w-auto" },
          content: { className: "!p-0 rounded-[5px]" },
          message: { className: "!m-0" },
          footer: { className: "justify-center !px-5 pt-[4px] !gap-4" },
          acceptButton: { className: " action primary" },
        }}
      />
      <div className="content mt-[18px]">
        <PostContent />
      </div>

      <div className="interactions flex pt-5 pb-4">
        <PostInteraction setVisible={setVisible} isModal={isModal} />
      </div>

      <div className="comment mt-1 relative" onClick={() => setVisible(true)}>
        <button className="w-full border border-border-input h-[48px]  !rounded-[5px] text-[12px] flex items-center justify-between px-5 py-[15px]">
          <span className="text-color-grey">Add a comment...</span>
          <span className="">
            <img src="/images/icons/send-icon.svg" alt="send icon" />
          </span>
        </button>
      </div>
      <PostModal visible={modal} setVisible={setModal}/>
      <CommentModal visible={visible} setVisible={setVisible} />
    </>
  );
};

export default SinglePost;
