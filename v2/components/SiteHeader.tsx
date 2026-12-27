"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "../content/site";

export default function SiteHeader() {
  const path = `${usePathname().replace(/\/$/, "")}/`;
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function closeAndFocus() {
    if (details.current) details.current.open = false;
    summary.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    function dismissOutside(event: MouseEvent) {
      const disclosure = details.current;
      if (!disclosure?.open || disclosure.contains(event.target as Node)) return;
      if (disclosure.contains(document.activeElement)) summary.current?.focus({ preventScroll: true });
      disclosure.open = false;
    }

    document.addEventListener("click", dismissOutside);
    return () => document.removeEventListener("click", dismissOutside);
  }, []);

  return (
    <header className="site-header">
      <Link className="site-name" href="/" aria-label={`${site.name} — Home`} aria-current={path === "/" ? "page" : undefined}>
        {site.name}
      </Link>
      <nav className="header-navigation" aria-label="Main navigation">
        <details
          ref={details}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              event.currentTarget.open = false;
            }
          }}
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !event.currentTarget.open) return;
            event.preventDefault();
            closeAndFocus();
          }}
        >
          <summary ref={summary} aria-label="Navigation menu" aria-controls="header-menu">
            <Menu className="nav-open-icon" size={20} aria-hidden="true" />
            <X className="nav-close-icon" size={20} aria-hidden="true" />
          </summary>
          <ul id="header-menu" className="nav-panel">
            {site.navigation.map(({ label, href }) => {
              const current = path === href ? "page" : href !== "/" && path.startsWith(href) ? "location" : undefined;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={href === "/contact/" ? "nav-contact" : undefined}
                    aria-current={current}
                    onNavigate={closeAndFocus}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>
      </nav>
    </header>
  );
}
