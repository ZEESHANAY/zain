import { cn } from "@/lib/utils";

/**
 * Credential/badge motif only (§13) — never used as repeated decorative
 * wallpaper. A single, simple geometric mark, standing in for the real
 * logo file until one is provided (see PLACEHOLDERS.md).
 */
export function MapleLeafBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-maple-red", className)}
      aria-hidden="true"
    >
      <path
        d="M12 2l1.1 2.9 2.6-1.6-.4 3 3-.7-1.7 2.6L20 9.5l-2.6 1 1.8 2.3-3-.2.6 2.9-2.6-1.5L13.6 17H12v3H10.4l-1.6-3.5-2.6 1.5.6-2.9-3 .2 1.8-2.3-2.6-1 3.4-1.3-1.7-2.6 3 .7-.4-3 2.6 1.6L12 2z"
        fill="currentColor"
      />
    </svg>
  );
}
