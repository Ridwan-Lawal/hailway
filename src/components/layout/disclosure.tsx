export function Disclosure({
  title,
  detail,
  children,
}: {
  title: string;
  detail?: string;
  children: React.ReactNode;
}) {
  return (
    <details className="disclosure">
      <summary className="flex gap-3 items-center justify-between list-none [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="type-h4">{title}</span>
          {detail && (
            <span className="block mt-1 type-body-small tabular-nums">
              {detail}
            </span>
          )}
        </span>
        <svg
          aria-hidden="true"
          className="shrink-0"
          width="24"
          height="24"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.6"
        >
          <path d="M3 12h18" />
          <path d="M12 3v18" />
        </svg>
      </summary>
      <p className="pt-2 pb-6 text-muted-foreground max-w-[52ch] text-pretty">
        {children}
      </p>
    </details>
  );
}
