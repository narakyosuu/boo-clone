import Badge from "./Badge";
import { IconDots } from "@tabler/icons-react";

export default function FeedCardHeader({ feed }) {
  return (
    <div className="flex items-start gap-3">
      {/* Avatar */}
      <img
        src={feed.imageUrl}
        alt={feed.name}
        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Name + Right */}
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-white-900 truncate">{feed.name}</h3>

          <div className="flex items-center gap-2 text-gray-400">
            <span className="text-sm whitespace-nowrap">{feed.postDate}</span>
            <IconDots size={18} />
          </div>
        </div>

        {/* Personality & Sign */}
        <div className="flex gap-2 mt-1 flex-wrap">
          <Badge label={feed.personality} color={feed.personalityColor} />
          <Badge label={feed.sign} icon={false} />
        </div>
      </div>
    </div>
  );
}
