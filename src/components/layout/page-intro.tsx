import type { ReactNode } from "react";

export function PageIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="frame grid items-end gap-grid-gap py-section @3xl:grid-cols-[1.65fr_1fr]">
      <div>
        <p className="section-index">{label}</p>
        <h1 className="type-display" data-entry>
          {title}
          <span className="text-primary-action">.</span>
        </h1>
      </div>
      <div
        className="type-body-large text-muted-foreground max-w-[38ch]"
        data-lead
      >
        {children}
      </div>
    </div>
  );
}
