"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-7 lg:px-10"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0752a0]"
          aria-label="SkillKwiz home"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={54}
            height={54}
            priority
            className="h-12 w-12 object-contain sm:h-[54px] sm:w-[54px]"
          />
          <span className="text-xl font-extrabold tracking-tight text-[#103c70] sm:text-2xl">
            Skill<span className="text-[#ee4663]">Kwiz</span>
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#103c70] transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0752a0] md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <div
          id="primary-navigation"
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col gap-1 border-b border-slate-100 bg-white px-5 pb-5 pt-2 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-blue-50 text-[#0752a0]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#0752a0]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/#signup"
            onClick={() => setIsMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center rounded-full bg-[#f14e68] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#dc3652] md:ml-2 md:mt-0"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}
