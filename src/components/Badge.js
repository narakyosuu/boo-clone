import { IconSparkles } from "@tabler/icons-react";

export default function Badge({
  label,
  color = "gray",
  icon = true,
  size = "sm",
}) {
  const sizeClass = size === "md" ? "text-sm px-3 py-1" : "text-xs px-2 py-0.5";

  const colorClass =
    color === "yellow"
      ? "bg-yellow-900/30 text-yellow-300 border-yellow-500/40"
      : color === "red"
      ? "bg-red-900/30 text-red-300 border-red-500/40"
      : color === "blue"
      ? "bg-blue-900/30 text-blue-300 border-blue-500/40"
      : "bg-gray-800 text-gray-300 border-gray-600";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${sizeClass} ${colorClass}`}
    >
      {icon && <IconSparkles size={12} />}
      {label}
    </span>
  );
}
