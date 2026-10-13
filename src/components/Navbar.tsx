"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PhoneCall, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/courses", label: "دوره‌ها" },
    { href: "/blog", label: "بلاگ" },
    { href: "/faq", label: "سوالات متداول" },
    { href: "/contact", label: "تماس با ما" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-white/70 backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2.5 sm:px-6 sm:py-3">
        
        {/* Right Side: Hamburger Button (mobile only) + Brand Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Hamburger Button placed to the right of the logo */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex md:hidden p-1.5 rounded-xl text-brand-navy hover:bg-slate-100/80 transition"
            aria-label="باز کردن منو"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/logo.png"
              alt="لوگو آکادمی دژاوو"
              width={36}
              height={36}
              className="rounded-lg object-contain w-8 h-8 sm:w-9 sm:h-9"
              priority
            />
            <div className="flex flex-col">
              <span className="text-sm sm:text-lg font-bold tracking-tight text-brand-navy leading-none sm:leading-tight">
                آکادمی دژاوو
              </span>
              <span className="text-[9px] sm:text-xs text-slate-500 font-medium tracking-wide mt-0.5">
                DEJAVU ACADEMY
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links (Center) */}
        <nav className="hidden items-center gap-8 md:flex text-sm font-medium text-slate-700">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-brand-blue transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Left Side: CTA Button (Visible on both Mobile and Desktop) */}
        <div className="flex items-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-brand-orange px-3 py-2 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition hover:opacity-90 active:scale-95 shrink-0"
          >
            <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>دریافت مشاوره</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200/60 bg-white/95 backdrop-blur-2xl px-6 py-5 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3.5 text-sm font-bold text-slate-800">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-1 hover:text-brand-blue transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}