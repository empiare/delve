import { cn } from "@/lib/utils";

export function DelveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        className="fill-foreground"
      />
      <text
        x="15"
        y="22"
        textAnchor="middle"
        className="fill-background font-serif text-[17px] font-semibold"
      >
        D
      </text>
      <path
        d="M21.5 25.5 L27 25.5"
        className="stroke-brand"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
