import {
  IconHeart,
  IconMessageCircle,
  IconSend,
  IconCornerUpLeft,
  IconStar,
} from "@tabler/icons-react";

export default function FeedCardFooter({ like = 0, comment = 0 }) {
  return (
    <div className="mt-4 flex justify-between items-center text-gray-500">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 hover:text-red-500">
          <IconHeart size={18} />
          <span>{like}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-blue-500">
          <IconMessageCircle size={18} />
          <span>{comment}</span>
        </div>
        <IconSend size={18} className="cursor-pointer" />
        <IconCornerUpLeft size={18} className="cursor-pointer" />
        <IconStar size={18} className="cursor-pointer" />
      </div>

      {/* RIGHT */}
      <span className="text-sm cursor-pointer hover:underline">Reply</span>
    </div>
  );
}
