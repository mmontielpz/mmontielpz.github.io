"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ items }: { items: readonly { label: string; href: string }[] }) {
  const path = `${usePathname().replace(/\/$/, "")}/`;
  return (
    <ul>
      {items.map(({ label, href }) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <li key={href}>
            <Link href={href} aria-current={active ? "page" : undefined}>{label}</Link>
          </li>
        );
      })}
    </ul>
  );
}
