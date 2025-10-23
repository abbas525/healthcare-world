
import React, { useState } from "react";
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Avatar } from 'primereact/avatar';
import SinglePost from "../feeds/SinglePost";
import PostComment from "../forms/PostComment";
import SingleComment from "../shared/SingleComment";
import { ScrollPanel } from 'primereact/scrollpanel';

export default function CommentModal({visible ,setVisible}) {
  
    const replies = [
        {
          id: 1,
          text: "This is such a great post, thanks for sharing!",
          nestedReplies: [
            { id: 5, text: "I agree! Really informative!" },
            { id: 6, text: "Yes, I learned a lot from this." }
          ]
        },
        {
          id: 2,
          text: "I completely agree with what you said!",
          nestedReplies: [
            { id: 7, text: "Exactly! This topic needs more attention." }
          ]
        },
        {
          id: 3,
          text: "This really made me think, well done!",
          nestedReplies: []
        },
        {
          id: 4,
          text: "Loved reading this, looking forward to more!",
          nestedReplies: [
            { id: 8, text: "Same here! Can't wait for the next post." },
            { id: 9, text: "The insights shared are valuable!" }
          ]
        }
      ];

    const headerElement = (
            <h3 className="text-base font-medium text-secondary-text">Daniel’s Post</h3>
            );

    const footerContent = (
            <PostComment isModal={true} />
    );

    return (
        <div className="card flex justify-content-center">
            <Dialog visible={visible}  header={headerElement} footer={footerContent} style={{ width: '50rem' }} onHide={() => {if (!visible) return; setVisible(false); }}
               blockScroll={true}
               pt={{
                    header:{className:"!rounded-tl-[5px] !rounded-tr-[5px] border-b border-[#EEF0F6] !p-5"},
                    headertitle:{className:"w-full text-center"},
                    closeButton:{className:"!w-[14px] !h-[14px]"},
                    closeButtonIcon:{className:"text-body-text"},
                    content:{className:"!px-5 !pt-5 !pb-0"},
                    footer:{className:"!p-0  "}
                }}
                
                >
             <ScrollPanel className={`w-full  h-[350px]  `}>
                      <SinglePost isModal={true}/>
                        <div className="pt-4  space-y-5  border-t border-border-grey">
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        <SingleComment replies={replies}/>
                        </div>
                    </ScrollPanel>
            </Dialog>
        </div>
    )
}
        