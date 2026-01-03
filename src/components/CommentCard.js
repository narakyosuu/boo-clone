import FeedCardHeader from "./FeedCardHeader";
import FeedCardBody from "./FeedCardBody";
import FeedCardFooter from "./FeedCardFooter";

export default function CommentCard({ comment }) {
  return (
    <div className="ml-10 bg-gray-900 rounded-lg p-3 border border-gray-200 cursor-pointer">
      <FeedCardHeader feed={comment} />
      <FeedCardBody content={comment.post} />
      <FeedCardFooter />
    </div>
  );
}
