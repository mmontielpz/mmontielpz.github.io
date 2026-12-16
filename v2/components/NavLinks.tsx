"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ items }: { items: readonly { label: string; href: string }[] }) {
  const path = `${usePathname().replace(/\/$/, "")}/`;
  return (
    <ul>
      {items.map(({ label, href }) => (
        <li key={href}>
          <Link href={href} aria-current={path.startsWith(href) ? "page" : undefined}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}
