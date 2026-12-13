import Link from "next/link";

export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="shrink-0"
    >
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

export function Action({
  href = "/book",
  children = "Book a transfer",
}: {
  href?: string;
  children?: React.ReactNode;
}) {
  return (
    <Link
      prefetch={false}
      href={href}
      className="action action-primary type-label"
    >
      {children}
      <Arrow />
    </Link>
  );
}
