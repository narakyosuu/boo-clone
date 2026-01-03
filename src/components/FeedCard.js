import { useState } from "react";
import FeedCardHeader from "./FeedCardHeader";
import FeedCardBody from "./FeedCardBody";
import FeedCardFooter from "./FeedCardFooter";
import CommentCard from "./CommentCard";

export default function FeedCard({ feed }) {
  const [showComments, setShowComments] = useState(false);

  return (
    <div className="space-y-3">
      <div
        className="bg-gray-900 rounded-xl p-4 border border-gray-200 cursor-pointer"
        onClick={() => setShowComments((p) => !p)}
      >
        <FeedCardHeader feed={feed} />
        <FeedCardBody content={feed.post} />
        <FeedCardFooter like={feed.like} comment={feed.comment} />
      </div>

      {/* COMMENT CARDS */}
      {showComments && feed.comments?.length > 0 && (
        <div className="ml-8 mt-2 space-y-2">
          {feed.comments.map((c) => (
            <div
              key={c.id}
              className="bg-gray-900 rounded-xl p-3 border cursor-pointer"
            >
              <FeedCardHeader feed={c} />
              <FeedCardBody content={c.post} />
              <FeedCardFooter like={c.like} comment={c.comment} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
