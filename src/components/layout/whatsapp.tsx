import type { ReactNode } from "react";
import { demo } from "@/lib/demo";

export function WhatsApp({
  children = "Demo WhatsApp",
  className = "inline-action",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={`whatsapp ${className}`}
      href={demo.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
    >
      {children}
      <svg
        aria-hidden="true"
        className="shrink-0"
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M4 16 16 4M4 4h12v12" />
      </svg>
      <span className="sr-only">
        Developer contact, opens WhatsApp in a new tab
      </span>
    </a>
  );
}

// Keep the shortcut in flow when a tablet or enlarged type leaves too
// little room beside the fleet and service actions.
export function FloatingContact() {
  return (
    <div className="bottom-4 z-10 pointer-events-none justify-end px-gutter pb-4 hidden @min-[45rem]:flex @min-[75rem]:sticky">
      <WhatsApp className="pointer-events-auto inline-flex items-center gap-2 min-h-control rounded-primary bg-inverse-background text-inverse-foreground type-label px-5 border border-inverse-muted" />
    </div>
  );
}
