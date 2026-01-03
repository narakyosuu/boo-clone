import { useEffect, useState } from "react";
import { IconHeart, IconMessageCircle, IconShare } from "@tabler/icons-react";

export default function RelatedColumn() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/related-posts")
      .then((res) => res.json())
      .then((json) => {
        setPosts(json.data || []);
        setLoading(false);
      });
  }, []);

  return (
    <aside
      className="
        w-full
        lg:w-full
        bg-gray-900
        text-white
        rounded-xl
        p-4
        h-auto
        lg:h-full
        overflow-y-auto
        scrollbar-hide
      "
    >
      <h2 className="text-lg font-semibold mb-4">Related Posts</h2>

      {loading && <p className="text-sm text-gray-400">Loading...</p>}

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="
              bg-gray-800
              rounded-lg
              p-4
              hover:bg-gray-700
              transition
              cursor-pointer
            "
          >
            {/* TOP LABEL */}
            <p className="text-xs text-gray-400 mb-1">Question of the Day</p>

            {/* CONTENT + DATE */}
            <div className="flex justify-between items-start gap-2 mb-3">
              <p className="text-sm font-medium leading-snug line-clamp-2">
                {post.content}
              </p>
              <span className="text-xs text-gray-400 whitespace-nowrap">
                {post.date}
              </span>
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <div className="flex items-center gap-1">
                <IconHeart size={14} />
                <span>{post.likes}</span>
              </div>

              <div className="flex items-center gap-1">
                <IconMessageCircle size={14} />
                <span>{post.comments}</span>
              </div>

              <div className="flex items-center gap-1">
                <IconShare size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
