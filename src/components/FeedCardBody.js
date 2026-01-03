export default function FeedCardBody({ content }) {
  if (!content) return null;

  return <div className="mt-3 text-sm text-white-800">{content}</div>;
}
