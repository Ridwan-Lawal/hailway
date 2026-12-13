"use client";
import { WhatsApp } from "@/components/layout/whatsapp";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { demo, navigation } from "@/lib/demo";
import { Arrow } from "./action";

export function SiteHeader() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const node = dialog.current!;
    const desktop = matchMedia("(min-width: 60rem)");
    const dismiss = () => node.close();
    // Native fragment links preserve focus, but their history entries initially
    // lack router state. Sync them so Back can restore the page behind a link.
    const syncAnchor = () => {
      if (!history.state) history.replaceState(null, "", location.href);
    };
    window.addEventListener("hashchange", syncAnchor);
    desktop.addEventListener("change", dismiss);
    window.addEventListener("popstate", dismiss);
    return () => {
      desktop.removeEventListener("change", dismiss);
      window.removeEventListener("popstate", dismiss);
      window.removeEventListener("hashchange", syncAnchor);
      node.close();
    };
  }, []);
  function links(mobile = false) {
    const items = mobile ? [...navigation, ["/faq", "FAQs"]] : navigation;
    return items.map(([href, label]) => (
      <Link
        key={href}
        prefetch={false}
        href={href}
        onClick={close}
        aria-current={path === href ? "page" : undefined}
        className="nav-item"
      >
        {label}
      </Link>
    ));
  }
  const book = (
    <Link
      prefetch={false}
      href="/book"
      onClick={close}
      aria-current={path.startsWith("/book") ? "page" : undefined}
      className="action rounded-primary type-label"
    >
      Book a transfer <Arrow />
    </Link>
  );
  return (
    <header id="top" tabIndex={-1} className="frame py-3 min-[60rem]:py-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:bg-foreground focus:text-background focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      {path === "/" && (
        <a
          href="#journey"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:bg-foreground focus:text-background focus:px-5 focus:py-3"
        >
          Skip to journey
        </a>
      )}
      <nav
        aria-label="Main"
        className="mast flex items-center justify-between gap-x-3 gap-y-2 flex-wrap type-label"
      >
        <Link
          href="/"
          prefetch={false}
          className="flex min-h-control items-center"
        >
          <Image
            src="/brand/logo.svg"
            alt="Hailway home"
            width={196}
            height={40}
            loading="eager"
            className="h-auto w-30 min-[60rem]:w-40 desktop:w-44"
          />
        </Link>
        <div className="hidden min-[60rem]:flex items-center gap-x-7 desktop:gap-x-10">
          {links()}
        </div>
        <div className="hidden min-[60rem]:block">{book}</div>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-controls="site-menu"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
          className="inline-flex min-[60rem]:hidden min-h-control items-center gap-3 cursor-pointer"
        >
          Menu{" "}
          <svg
            aria-hidden="true"
            width="26"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M0 5h26M6 13h20" />
          </svg>
        </button>
      </nav>
      <dialog
        id="site-menu"
        aria-label="Site menu"
        className="site-menu inverse"
        ref={dialog}
        onClose={() => setOpen(false)}
      >
        <div className="frame flex flex-col min-h-dvh py-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <Image
              src="/brand/logo-inverse.svg"
              alt="Hailway"
              width={120}
              height={25}
            />
            <button
              className="min-h-control inline-flex items-center gap-3 type-label cursor-pointer"
              type="button"
              onClick={close}
            >
              Close{" "}
              <svg
                width="22"
                height="22"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m3 3 16 16M3 19 19 3" />
              </svg>
            </button>
          </div>
          <nav className="my-auto py-8" aria-label="Mobile">
            {links(true)}
            {book}
          </nav>
          <div className="type-body-small text-inverse-muted pb-4">
            <p>{demo.area} · Developer contact</p>
            <WhatsApp>Demo WhatsApp · {demo.whatsapp}</WhatsApp>
            <p>Example email · {demo.email}</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function PageLinks() {
  if (usePathname() !== "/") return null;
  return (
    <nav
      aria-label="On this page"
      className="frame flex flex-wrap gap-x-6 type-label py-2 border-b border-inverse-muted/30"
    >
      {["Journey", "Vehicles", "How it works", "Contact"].map((label) => (
        <a
          key={label}
          className="inline-flex min-h-control items-center hover:underline underline-offset-4"
          href={"#" + label.toLowerCase().replaceAll(" ", "-")}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
