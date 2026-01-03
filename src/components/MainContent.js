import UniversesColumn from "./UniversesColumn";
import FeedColumn from "./FeedColumn";
import RelatedColumn from "./RelatedColumn";

export default function MainContent() {
  return (
    <div className="h-full flex gap-6 p-6 overflow-hidden">
      {/* LEFT — 0.5 */}
      <ScrollableColumn grow="grow-[0.5]">
        <UniversesColumn />
      </ScrollableColumn>

      {/* CENTER — 1.5 */}
      <ScrollableColumn grow="grow-[1.5]">
        <FeedColumn />
      </ScrollableColumn>

      {/* RIGHT — 1 */}
      <ScrollableColumn grow="grow-1">
        <RelatedColumn />
      </ScrollableColumn>
    </div>
  );
}

function ScrollableColumn({ children, grow }) {
  return (
    <div
      className={`
        ${grow}
        min-w-0
        h-full
        overflow-y-auto
        scrollbar-hide
      `}
    >
      {children}
    </div>
  );
}
