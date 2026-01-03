export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h4 className="font-semibold">{post.title}</h4>
      <p className="text-sm text-gray-500 mt-1">by {post.author}</p>

      <div className="mt-3 h-20 bg-gray-100 rounded-md" />
    </div>
  );
}
