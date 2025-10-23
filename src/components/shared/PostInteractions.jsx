import { useState } from "react";
import { Link } from "react-router-dom";

const PostInteraction = ({ setVisible, isModal }) => {
  const [like, setLike] = useState(false)
  return (
    <>
      <div className="flex items-center">
         <button onClick={()=>{setLike(!like)}}>
            <img src={like ? '/images/icons/love.svg' : '/images/icons/unliked.svg'} className="size-[24px]" />
          </button>
        <span className="ml-[6px] text-secondary-text">58</span>
      </div>
      <div className="flex items-center ml-8">
        {isModal ? (
          <button>
            <img src="/images/icons/comment.svg" />
          </button>
        ) : (
          <button onClick={() => setVisible(true)}>
            <img src="/images/icons/comment.svg" />
          </button>
        )}

        <span className="ml-[6px] text-secondary-text">112</span>
      </div>
    </>
  );
};

export default PostInteraction;
