import PollView from "../shared/PollView";
import SinglePost from "./SinglePost";

const FeedPost = ( ) => {
    return ( 
        <div className="feed p-5 componentOutline">
           <SinglePost />
           {/* <PollView /> */}
        </div>
     );
}
 
export default FeedPost;