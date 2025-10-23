import { Image } from "primereact/image";
import PostGallery from "./PostGallery";
import PostDoc from "./PostDoc";

const PostContent = () => {
  const media = [
    { src: "/images/pages/post.jpg", type: "image" },
    {
      src: "/videos/sample.mp4",
      type: "video",
      poster: "/images/pages/post.jpg",
    },
    {
      src: "/videos/sample.mp4",
      type: "video",
      poster: "/images/pages/post.jpg",
    },
    {
      src: "/videos/sample.mp4",
      type: "video",
      poster: "/images/pages/post.jpg",
    },
    //  { src: '/images/pages/post2.jpg',type: 'image'},
    // { src: '/images/pages/post.jpg', type: 'image'},
    // { src: '/images/pages/post.jpg', type: 'image' },
    //    { src: '/images/pages/post.jpg', alt: 'Image 1' },
    //  { src: '/images/pages/post.jpg', alt: 'Image 1' },
  ];

  return (
    <>
      <p className="text-sm text-secondary-text leading-[18.2px]" style={{overflowWrap: 'anywhere'}}>
        Currently, there are devices pillboxes and other tools to help you take
        your medications as your healthcare provider prescribed. But if you own
        a smartphone, you have access to simple tools such as mobile apps to
        remind you when to take your medications.
      </p>
      {/* <PostGallery media={media}  /> */}
      <PostDoc />

    </>
  );
};

export default PostContent;
