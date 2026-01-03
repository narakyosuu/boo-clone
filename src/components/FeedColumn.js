import { useEffect, useState, useCallback } from "react";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import FeedCard from "./FeedCard";

export default function FeedColumn() {
  const [page, setPage] = useState(1);
  const [feeds, setFeeds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    setPage((prev) => prev + 1);
  }, [isLoading, hasMore]);

  const bottomRef = useInfiniteScroll(loadMore);

  useEffect(() => {
    setIsLoading(true);

    fetch(`/api/posts?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        // karena API dummy selalu return 2 item,
        // kita stop di page 1 dulu
        if (page > 1) {
          setHasMore(false);
          return;
        }

        setFeeds(data.data);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [page]);

  return (
    <div className="flex flex-col gap-4">
      {feeds.map((feed) => (
        <FeedCard key={feed.id} feed={feed} />
      ))}

      {hasMore && <div ref={bottomRef} className="h-1" />}
    </div>
  );
}
