"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-[color:var(--background)]/90 backdrop-blur-md" style={{ borderColor: "var(--border)" }}>
      <div className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="text-sm font-medium uppercase tracking-[0.16em]">
          Stuti Paudel
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm transition-opacity hover:opacity-55">
              {link.label}
            </Link>
          ))}
          <a
            href="/Stuti-Paudel-Resume.pdf"
            className="text-sm transition-opacity hover:opacity-55"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button type="button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-shell flex flex-col gap-5 border-t py-6 md:hidden" style={{ borderColor: "var(--border)" }}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href="/Stuti-Paudel-Resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
